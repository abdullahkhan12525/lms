
import nodeMailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config()

const transport = nodeMailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.my_email,
        pass: process.env.email_app_pass,
    },
    secure: false,
})

const sendEmail = async (to, otp) => {
    try {
        await transport.sendMail({
            from: process.env.my_email,
            to: to,
            subject: "OTP VERIFICATION ",
            html: `
        <h1>Verify Account</h1>
        <p> your otp is: ${otp} </p>
        `
        })

    }
    catch (err) {
        console.log("sending mail log", err);
        return err
    }
}

export default sendEmail;