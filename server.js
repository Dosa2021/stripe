const express = require('express')
const app = express()
const port = 3000

require('dotenv').config();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const YOUR_DOMAIN = 'http://localhost:3000/'

app.use(express.static('public'))

app.post('/create-checkout-session', async(req, res) => {
  try {
    const prices = await stripe.prices.list();
    console.log(prices)
    const session = await stripe.checkout.sessions.create({
      line_items: [{
        price: prices.data[0].id,
        quantity: 1
      }],
      mode: 'subscription',
      success_url: `${YOUR_DOMAIN}/success.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${YOUR_DOMAIN}/cancel.html`,
    });

    res.redirect(303, session.url);
  } catch(err) {
    console.log('err-----------')
    console.log(err)
  }
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})