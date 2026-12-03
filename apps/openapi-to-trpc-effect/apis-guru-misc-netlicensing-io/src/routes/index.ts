import { initTRPC } from '@trpc/server'
import { licenseRouter } from './license'
import { licenseeRouter } from './licensee'
import { licensetemplateRouter } from './licensetemplate'
import { paymentmethodRouter } from './paymentmethod'
import { productRouter } from './product'
import { productmoduleRouter } from './productmodule'
import { tokenRouter } from './token'
import { transactionRouter } from './transaction'
import { utilityRouter } from './utility'

const t = initTRPC.create()

export const appRouter = t.router({
  license: licenseRouter,
  licensee: licenseeRouter,
  licensetemplate: licensetemplateRouter,
  paymentmethod: paymentmethodRouter,
  product: productRouter,
  productmodule: productmoduleRouter,
  token: tokenRouter,
  transaction: transactionRouter,
  utility: utilityRouter,
})
