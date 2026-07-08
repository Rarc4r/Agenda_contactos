import React, { Fragment, useEffect, useRef, useState } from "react";
import { Contacto } from "./Contacto";
import Swal from 'sweetalert2';
const SUPABASE_URL = 'https://oquewlensiuttasgfhaf.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9xdWV3bGVuc2l1dHRhc2dmaGFmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI5MTU3NzEsImV4cCI6MjA5ODQ5MTc3MX0.A0fuCDl2SUWCWwqnSj2x8R8-25qYp3htcC6mupa8FE4';

export function AgendaContactos () {
    const [contactos, setContactos] = useState([]);
    
    const nombreRef = useRef();
    const apellidoRef = useRef();

   const agregarContacto = async () => {
        const nombreIngresado = nombreRef.current.value.trim();
        const apellidoIngresado = apellidoRef.current.value.trim();

        if (!nombreIngresado || !apellidoIngresado) {
            Swal.fire('Faltan datos', '¡Debes ingresar nombre y apellido!', 'warning');
            return;
        }

        try {
            const respuesta = await fetch(`${SUPABASE_URL}/rest/v1/contacto`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'apikey': SUPABASE_KEY,
                    'Authorization': `Bearer ${SUPABASE_KEY}`
                },
                body: JSON.stringify({
                    nombre: nombreIngresado,
                    apellido: apellidoIngresado
                })
            });

            if (!respuesta.ok) {
                const errorSupabase = await respuesta.json();
                throw new Error("Motivo del rechazo: " + (errorSupabase.message || JSON.stringify(errorSupabase)));
            }

            Swal.fire({
                title: '¡Contacto Guardado!',
                text: 'El contacto se subió exitosamente a la nube.',
                icon: 'success',
                timer: 2000,
                showConfirmButton: false
            });

            cargarContactos();

            nombreRef.current.value = "";
            apellidoRef.current.value = "";

        } catch (error) {
            Swal.fire('Error de conexión', error.message, 'error');
        }
    };

    const cargarContactos = async () => {
        try {
            const respuesta = await fetch(`${SUPABASE_URL}/rest/v1/contacto?select=*,dato_contacto(*)`, {
                method: 'GET',
                headers: {
                    'apikey': SUPABASE_KEY,
                    'Authorization': `Bearer ${SUPABASE_KEY}`
                }
            });

            if (!respuesta.ok) {
                throw new Error("Error al traer los datos");
            }

            const datos = await respuesta.json();
            
            setContactos(datos); 

        } catch (error) {
            console.error("Hubo un problema cargando la lista:", error);
        }
    };

    const eliminarContacto = async (id) => {
        try {
            const respuesta = await fetch(`${SUPABASE_URL}/rest/v1/contacto?id_contacto=eq.${id}`, {
                method: 'DELETE',
                headers: {
                    'apikey': SUPABASE_KEY,
                    'Authorization': `Bearer ${SUPABASE_KEY}`
                }
            });

            if (!respuesta.ok) {
                throw new Error("No se pudo borrar el contacto");
            }
            cargarContactos();

        } catch (error) {
            alert("Error al eliminar: " + error.message);
        }
    };
   
    const eliminarDato = async (idDato) => {
        try {
            const respuesta = await fetch(`${SUPABASE_URL}/rest/v1/dato_contacto?id_dato_contacto=eq.${idDato}`, {
                method: 'DELETE',
                headers: {
                    'apikey': SUPABASE_KEY,
                    'Authorization': `Bearer ${SUPABASE_KEY}`
                }
            });
            if (!respuesta.ok) throw new Error("No se pudo borrar el dato");
            
            cargarContactos(); 
        } catch (error) {
            alert("Error al eliminar dato: " + error.message);
        }
    };

    const agregarDato = async (e, idContacto) => {
        e.preventDefault();

        const tipoDato = e.target.tipo.value;
        const clasificacion = e.target.clasificacion.value;
        const valorIngresado = e.target.valor.value.trim(); 

        if (!valorIngresado) {
            Swal.fire('Ups...', '¡Debes escribir un dato primero!', 'warning');
            return;
        }


        if (clasificacion === "correo" && !valorIngresado.includes("@")) {
            Swal.fire('Correo inválido', 'Asegúrate de incluir el "@" en la dirección.', 'error');
            return;
        }

        if (clasificacion === "telefono") {
            const esNumeroValido = /^[0-9+\- ]+$/.test(valorIngresado);
            if (!esNumeroValido) {
                Swal.fire('Teléfono inválido', 'El teléfono solo debe contener números y el signo +.', 'error');
                return;
            }
        }

        if (clasificacion === "direccion") {
            if (valorIngresado.length < 5) {
                Swal.fire('Dirección muy corta', 'Por favor ingresa una dirección real (ej: Los Pinos 123).', 'warning');
                return;
            }
            
            const tieneLetras = /[a-zA-ZáéíóúÁÉÍÓÚñÑ]/.test(valorIngresado);
            if (!tieneLetras) {
                Swal.fire('Formato inválido', 'Una dirección debe contener el nombre de la calle.', 'error');
                return;
            }
        }

        const paqueteDato = {
            id_contacto: idContacto,
            tipo: tipoDato
        };
        
        paqueteDato[clasificacion] = valorIngresado; 

        try {
            const respuesta = await fetch(`${SUPABASE_URL}/rest/v1/dato_contacto`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'apikey': SUPABASE_KEY,
                    'Authorization': `Bearer ${SUPABASE_KEY}`
                },
                body: JSON.stringify(paqueteDato)
            });

            if (!respuesta.ok) throw new Error("El dato rebotó en la base de datos");
            Swal.fire({
                title: '¡Guardado!',
                text: 'El dato extra se agregó al contacto.',
                icon: 'success',
                timer: 2000, 
                showConfirmButton: false
            });

            e.target.reset();
            cargarContactos(); 

        } catch (error) {
            Swal.fire('Error de conexión', error.message, 'error');
        }
    };

    useEffect(() => {
        cargarContactos();
    }, []);

    return (
    <Fragment>
        <div className="container m-5">
            <h2>Mi Agenda de Contactos</h2>
            <div className="row mb-4">
            <div className="col">
          <input ref={nombreRef} type="text" className="form-control" placeholder="Nombre" />
        </div>
        <div className="col">
          <input ref={apellidoRef} type="text" className="form-control" placeholder="Apellido" />
        </div>
        <div className="col-auto">
          <button onClick={agregarContacto} className="btn btn-success">Agregar</button>
        </div>
      </div>
      
    <ul className="list-group mt-4">
        {contactos.map((contacto) => (
          <Contacto 
            key={contacto.id_contacto} 
            contacto={contacto} 
            eliminarContacto={eliminarContacto}
            agregarDato={agregarDato}
            eliminarDato={eliminarDato}
          />
        ))}
      </ul>
    </div>
  </Fragment>
);
}