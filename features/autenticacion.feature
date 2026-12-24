# language: es
@login
Característica: Autenticación en la Book Store
  Como lector registrado
  Quiero iniciar sesión en la Book Store
  Para acceder a mi perfil y a mi colección de libros

  @smoke @positivo
  Escenario: Login exitoso con un usuario previamente creado
    Dado que existe un usuario registrado
    Y que estoy en la página de login
    Cuando inicio sesión con sus credenciales
    Entonces accedo a mi perfil
    Y el perfil muestra mi nombre de usuario

  @smoke @negativo
  Escenario: Login fallido con la contraseña incorrecta de un usuario existente
    Dado que existe un usuario registrado
    Y que estoy en la página de login
    Cuando inicio sesión con su usuario y una contraseña incorrecta
    Entonces veo el mensaje de error "Invalid username or password!"
    Y no se inicia ninguna sesión

  @negativo
  Escenario: Login fallido con un usuario que no existe
    Dado que estoy en la página de login
    Cuando inicio sesión con un usuario no registrado
    Entonces veo el mensaje de error "Invalid username or password!"
    Y no se inicia ninguna sesión

  @negativo
  Esquema del escenario: El login exige completar los campos obligatorios: falta <caso>
    Dado que estoy en la página de login
    Cuando intento iniciar sesión con el usuario "<usuario>" y la contraseña "<contraseña>"
    Entonces se marcan como obligatorios los campos "<campos>"
    Y no se inicia ninguna sesión

    Ejemplos:
      | caso          | usuario | contraseña | campos              |
      | el usuario    |         | Prueba#123 | usuario             |
      | la contraseña | lector  |            | contraseña          |
      | todo          |         |            | usuario, contraseña |
