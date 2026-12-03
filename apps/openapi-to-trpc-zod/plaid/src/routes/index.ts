import { initTRPC } from '@trpc/server'
import { assetReportRouter } from './asset-report'
import { craRouter } from './cra'
import { creditRouter } from './credit'
import { consumerReportRouter } from './consumer-report'
import { oauthRouter } from './oauth'
import { statementsRouter } from './statements'
import { consentRouter } from './consent'
import { itemRouter } from './item'
import { applicationRouter } from './application'
import { userAccountRouter } from './user-account'
import { profileRouter } from './profile'
import { networkRouter } from './network'
import { authRouter } from './auth'
import { transactionsRouter } from './transactions'
import { sandboxRouter } from './sandbox'
import { cashflowReportRouter } from './cashflow-report'
import { userRouter } from './user'
import { institutionsRouter } from './institutions'
import { accountsRouter } from './accounts'
import { categoriesRouter } from './categories'
import { identityRouter } from './identity'
import { dashboardUserRouter } from './dashboard-user'
import { identityVerificationRouter } from './identity-verification'
import { watchlistScreeningRouter } from './watchlist-screening'
import { beaconRouter } from './beacon'
import { protectRouter } from './protect'
import { businessVerificationRouter } from './business-verification'
import { processorRouter } from './processor'
import { betaRouter } from './beta'
import { webhookVerificationKeyRouter } from './webhook-verification-key'
import { liabilitiesRouter } from './liabilities'
import { paymentInitiationRouter } from './payment-initiation'
import { investmentsRouter } from './investments'
import { linkRouter } from './link'
import { sessionRouter } from './session'
import { transferRouter } from './transfer'
import { bankTransferRouter } from './bank-transfer'
import { employersRouter } from './employers'
import { incomeRouter } from './income'
import { employmentRouter } from './employment'
import { signalRouter } from './signal'
import { walletRouter } from './wallet'
import { issuesRouter } from './issues'
import { paymentProfileRouter } from './payment-profile'
import { partnerRouter } from './partner'
import { fdxRouter } from './fdx'

const t = initTRPC.create()

export const appRouter = t.router({
  assetReport: assetReportRouter,
  cra: craRouter,
  credit: creditRouter,
  consumerReport: consumerReportRouter,
  oauth: oauthRouter,
  statements: statementsRouter,
  consent: consentRouter,
  item: itemRouter,
  application: applicationRouter,
  userAccount: userAccountRouter,
  profile: profileRouter,
  network: networkRouter,
  auth: authRouter,
  transactions: transactionsRouter,
  sandbox: sandboxRouter,
  cashflowReport: cashflowReportRouter,
  user: userRouter,
  institutions: institutionsRouter,
  accounts: accountsRouter,
  categories: categoriesRouter,
  identity: identityRouter,
  dashboardUser: dashboardUserRouter,
  identityVerification: identityVerificationRouter,
  watchlistScreening: watchlistScreeningRouter,
  beacon: beaconRouter,
  protect: protectRouter,
  businessVerification: businessVerificationRouter,
  processor: processorRouter,
  beta: betaRouter,
  webhookVerificationKey: webhookVerificationKeyRouter,
  liabilities: liabilitiesRouter,
  paymentInitiation: paymentInitiationRouter,
  investments: investmentsRouter,
  link: linkRouter,
  session: sessionRouter,
  transfer: transferRouter,
  bankTransfer: bankTransferRouter,
  employers: employersRouter,
  income: incomeRouter,
  employment: employmentRouter,
  signal: signalRouter,
  wallet: walletRouter,
  issues: issuesRouter,
  paymentProfile: paymentProfileRouter,
  partner: partnerRouter,
  fdx: fdxRouter,
})
