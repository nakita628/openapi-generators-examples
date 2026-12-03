import { initTRPC } from '@trpc/server'
import { adjustAuthorisationRouter } from './adjust-authorisation'
import { authoriseRouter } from './authorise'
import { authorise3dRouter } from './authorise3d'
import { authorise3ds2Router } from './authorise3ds2'
import { cancelRouter } from './cancel'
import { cancelOrRefundRouter } from './cancel-or-refund'
import { captureRouter } from './capture'
import { donateRouter } from './donate'
import { getAuthenticationResultRouter } from './get-authentication-result'
import { refundRouter } from './refund'
import { retrieve3ds2ResultRouter } from './retrieve3ds2-result'
import { technicalCancelRouter } from './technical-cancel'
import { voidPendingRefundRouter } from './void-pending-refund'

const t = initTRPC.create()

export const appRouter = t.router({
  adjustAuthorisation: adjustAuthorisationRouter,
  authorise: authoriseRouter,
  authorise3d: authorise3dRouter,
  authorise3ds2: authorise3ds2Router,
  cancel: cancelRouter,
  cancelOrRefund: cancelOrRefundRouter,
  capture: captureRouter,
  donate: donateRouter,
  getAuthenticationResult: getAuthenticationResultRouter,
  refund: refundRouter,
  retrieve3ds2Result: retrieve3ds2ResultRouter,
  technicalCancel: technicalCancelRouter,
  voidPendingRefund: voidPendingRefundRouter,
})
