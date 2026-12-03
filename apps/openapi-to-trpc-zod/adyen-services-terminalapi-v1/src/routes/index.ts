import { initTRPC } from '@trpc/server'
import { loginRouter } from './login'
import { logoutRouter } from './logout'
import { enableserviceRouter } from './enableservice'
import { adminRouter } from './admin'
import { paymentRouter } from './payment'
import { cardacquisitionRouter } from './cardacquisition'
import { storedvalueRouter } from './storedvalue'
import { reversalRouter } from './reversal'
import { reconciliationRouter } from './reconciliation'
import { gettotalsRouter } from './gettotals'
import { balanceinquiryRouter } from './balanceinquiry'
import { transactionstatusRouter } from './transactionstatus'
import { abortRouter } from './abort'
import { diagnosisRouter } from './diagnosis'
import { displayRouter } from './display'
import { inputRouter } from './input'
import { printRouter } from './print'

const t = initTRPC.create()

export const appRouter = t.router({
  login: loginRouter,
  logout: logoutRouter,
  enableservice: enableserviceRouter,
  admin: adminRouter,
  payment: paymentRouter,
  cardacquisition: cardacquisitionRouter,
  storedvalue: storedvalueRouter,
  reversal: reversalRouter,
  reconciliation: reconciliationRouter,
  gettotals: gettotalsRouter,
  balanceinquiry: balanceinquiryRouter,
  transactionstatus: transactionstatusRouter,
  abort: abortRouter,
  diagnosis: diagnosisRouter,
  display: displayRouter,
  input: inputRouter,
  print: printRouter,
})
