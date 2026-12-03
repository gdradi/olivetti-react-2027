title This is a title

actor User

participantgroup #purple Frontend
participant Browser
participant AppReact
end

participantgroup #gray Backend
participant Server
database Database
end

User->Browser: digita URL
Browser->Server: request HTTP GET
activate Browser
Server->Browser: pagina con HTML + CSS + JS
Browser->Browser: disegna la pagina ed esegue eventuale codice javascript
Browser->AppReact: avvio
activate AppReact
AppReact->Server: request HTTP GET i dati degli ultimi post
Server
activate Server
Server->Database: query
Database->Server: dati
Server->AppReact: response dati in JSON   (post di instagram)
deactivate Server
AppReact->AppReact: visualizza opportunamente quei dati nella pagina

User->Browser: scrolla fino quasi alla fine dei post 
Browser->AppReact: segnala con un evento lo scroll dell'utente
AppReact->AppReact: request HTTP GET altri post
activate Server
Server->Database: query
Database->Server: dati
Server->AppReact: response dati in JSON   (post di instagram)
deactivate Server
AppReact->AppReact: visualizza opportunamente quei dati nella pagina
deactivate AppReact
deactivate Browser