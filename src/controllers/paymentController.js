import Stripe from "stripe";

import dotenv from "dotenv";
dotenv.config()
let stripe = new Stripe(process.env.stripe_sk)

export async function payAmount(req, res) {


    try {

        let session = await stripe.checkout.sessions.create({
            mode: "payment",
            customer_email: req.body.email,
            line_items: [
                {
                    price_data: {

                        currency: "usd",
                        product_data: {
                            name: req.body.name,
                            description: "buy new course",
                            images: [req.body.image_url]
                        },
                        unit_amount: req.body.price
                    },
                    quantity: 1
                }
            ],

            metadata:{

               

            },
            success_url: `http://localhost:5000/api/stripe/success/${req.body.email}`,
            cancel_url: "http://localhost:5000/api/stripe/cancel"
        })


        res.status(200).json({
            session: session
        })
    }

    catch (error) {

        res.status(500).json({
            message: error.message
        })
    }

}


export async function connectAccount(req, res) {

    try {

        let { email } = req.body

        const account = await stripe.account.create({
            type: "express",
            email
        })


        res.status(201).json({
            message: "account created successfully",
            data: account
        })

    }

    catch (error) {

        res.status(500).json({
            message: error.message
        })
    }

}



export async function createOnBoarding(req, res) {

    const { accountId } = req.body;

    try {

        const accountLink = await stripe.accountLinks.create({
            account: accountId,
            refresh_url: "http://localhost:5173/stripe/refresh",
            return_url: "http://localhost:5173/stripe/success",
            type: "account_onboarding"
        });

        res.status(201).json({
            message: "Stripe account created successfully",
            accountId: accountId,
            onboardingUrl: accountLink.url
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: error.message
        });
    }




}


