import nodemailer from "nodemailer";

export let enviar_correo2 = async (emailTo, asunto, content, mes, enlaceRestablecer) => {
    
    const userGmail = "yanfranblancosalas@gmail.com";
    const passAppGmail = "uzaq ibgn ugfs qiis"; // Recuerda proteger estas credenciales

    // Configurar el transportador de Nodemailer
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: userGmail,
            pass: passAppGmail,
        },
    });

    // Contenido HTML del correo con el botón para restablecer la contraseña
    const htmlContent = `
        <h1>Restablecimiento de contraseña</h1>
        <p>${content}</p>
        <p><b>Por favor, haz clic en el siguiente enlace para restablecer tu contraseña:</b></p>
        <a href="${enlaceRestablecer}" style="padding: 10px 20px; background-color: #4CAF50; color: white; text-decoration: none; border-radius: 5px;">Restablecer contraseña</a>
        <p>Si no solicitaste este cambio, puedes ignorar este mensaje.</p>
        <br>
        <p>¡Que tengas un gran día!</p>
    `;

    // Opciones del correo
    const mailOptions = {
        from: userGmail,
        to: emailTo,
        subject: asunto,
        html: htmlContent, // Enviar contenido en HTML
    };

    // Enviar el correo
    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.log("Error enviando el correo: " + error);
        } else {
            console.log("Email enviado: " + info.response);
        }
    });
};
