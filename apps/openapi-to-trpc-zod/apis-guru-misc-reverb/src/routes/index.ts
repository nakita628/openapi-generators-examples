import { initTRPC } from '@trpc/server'
import { articlesRouter } from './articles'
import { categoriesRouter } from './categories'
import { comparisonShoppingPagesRouter } from './comparison-shopping-pages'
import { conversationsRouter } from './conversations'
import { countriesRouter } from './countries'
import { cspsRouter } from './csps'
import { curatedSetsRouter } from './curated-sets'
import { currenciesRouter } from './currencies'
import { feedbackRouter } from './feedback'
import { handpickedRouter } from './handpicked'
import { listingConditionsRouter } from './listing-conditions'
import { listingsRouter } from './listings'
import { myRouter } from './my'
import { ordersRouter } from './orders'
import { paymentMethodsRouter } from './payment-methods'
import { priceguideRouter } from './priceguide'
import { productsRouter } from './products'
import { salesRouter } from './sales'
import { shippingRouter } from './shipping'
import { shopRouter } from './shop'
import { shopsRouter } from './shops'
import { wantsRouter } from './wants'
import { webhooksRouter } from './webhooks'

const t = initTRPC.create()

export const appRouter = t.router({
  articles: articlesRouter,
  categories: categoriesRouter,
  comparisonShoppingPages: comparisonShoppingPagesRouter,
  conversations: conversationsRouter,
  countries: countriesRouter,
  csps: cspsRouter,
  curatedSets: curatedSetsRouter,
  currencies: currenciesRouter,
  feedback: feedbackRouter,
  handpicked: handpickedRouter,
  listingConditions: listingConditionsRouter,
  listings: listingsRouter,
  my: myRouter,
  orders: ordersRouter,
  paymentMethods: paymentMethodsRouter,
  priceguide: priceguideRouter,
  products: productsRouter,
  sales: salesRouter,
  shipping: shippingRouter,
  shop: shopRouter,
  shops: shopsRouter,
  wants: wantsRouter,
  webhooks: webhooksRouter,
})
