import { initTRPC } from '@trpc/server'
import { accountRouter } from './account'
import { corporateRouter } from './corporate'
import { organizationRouter } from './organization'
import { processesRouter } from './processes'
import { sendersRouter } from './senders'
import { webhooksRouter } from './webhooks'
import { feedsRouter } from './feeds'
import { objectsRouter } from './objects'
import { contactsRouter } from './contacts'
import { conversationsRouter } from './conversations'
import { categoriesRouter } from './categories'
import { couponCollectionsRouter } from './coupon-collections'
import { couponsRouter } from './coupons'
import { ecommerceRouter } from './ecommerce'
import { ordersRouter } from './orders'
import { paymentsRouter } from './payments'
import { productsRouter } from './products'
import { eventsRouter } from './events'
import { inboundRouter } from './inbound'
import { loyaltyRouter } from './loyalty'
import { walletRouter } from './wallet'
import { automationRouter } from './automation'
import { emailCampaignsRouter } from './email-campaigns'
import { smsCampaignsRouter } from './sms-campaigns'
import { whatsappCampaignsRouter } from './whatsapp-campaigns'
import { companiesRouter } from './companies'
import { crmRouter } from './crm'
import { whatsappRouter } from './whatsapp'
import { smtpRouter } from './smtp'
import { transactionalSMSRouter } from './transactional-sms'

const t = initTRPC.create()

export const appRouter = t.router({
  account: accountRouter,
  corporate: corporateRouter,
  organization: organizationRouter,
  processes: processesRouter,
  senders: sendersRouter,
  webhooks: webhooksRouter,
  feeds: feedsRouter,
  objects: objectsRouter,
  contacts: contactsRouter,
  conversations: conversationsRouter,
  categories: categoriesRouter,
  couponCollections: couponCollectionsRouter,
  coupons: couponsRouter,
  ecommerce: ecommerceRouter,
  orders: ordersRouter,
  payments: paymentsRouter,
  products: productsRouter,
  events: eventsRouter,
  inbound: inboundRouter,
  loyalty: loyaltyRouter,
  wallet: walletRouter,
  automation: automationRouter,
  emailCampaigns: emailCampaignsRouter,
  smsCampaigns: smsCampaignsRouter,
  whatsappCampaigns: whatsappCampaignsRouter,
  companies: companiesRouter,
  crm: crmRouter,
  whatsapp: whatsappRouter,
  smtp: smtpRouter,
  transactionalSMS: transactionalSMSRouter,
})
