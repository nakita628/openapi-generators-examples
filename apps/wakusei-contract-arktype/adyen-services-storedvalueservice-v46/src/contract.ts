import { oc } from '@orpc/contract'
import {
  StoredValueBalanceCheckRequestSchema,
  StoredValueBalanceCheckResponseSchema,
  StoredValueBalanceMergeRequestSchema,
  StoredValueBalanceMergeResponseSchema,
  StoredValueIssueRequestSchema,
  StoredValueIssueResponseSchema,
  StoredValueLoadRequestSchema,
  StoredValueLoadResponseSchema,
  StoredValueStatusChangeRequestSchema,
  StoredValueStatusChangeResponseSchema,
  StoredValueVoidRequestSchema,
  StoredValueVoidResponseSchema,
} from './components'

export const contract = {
  postChangeStatus: oc
    .route({
      method: 'POST',
      path: '/changeStatus',
      tags: ['General'],
      summary: 'Changes the status of the payment method.',
      description: 'Changes the status of the provided payment method to the specified status.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(StoredValueStatusChangeRequestSchema)
    .output(StoredValueStatusChangeResponseSchema),
  postCheckBalance: oc
    .route({
      method: 'POST',
      path: '/checkBalance',
      tags: ['General'],
      summary: 'Checks the balance.',
      description: 'Checks the balance of the provided payment method.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(StoredValueBalanceCheckRequestSchema)
    .output(StoredValueBalanceCheckResponseSchema),
  postIssue: oc
    .route({
      method: 'POST',
      path: '/issue',
      tags: ['General'],
      summary: 'Issues a new card.',
      description: 'Issues a new card of the given payment method.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(StoredValueIssueRequestSchema)
    .output(StoredValueIssueResponseSchema),
  postLoad: oc
    .route({
      method: 'POST',
      path: '/load',
      tags: ['General'],
      summary: 'Loads the payment method.',
      description: 'Loads the payment method with the specified funds.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(StoredValueLoadRequestSchema)
    .output(StoredValueLoadResponseSchema),
  postMergeBalance: oc
    .route({
      method: 'POST',
      path: '/mergeBalance',
      tags: ['General'],
      summary: 'Merge the balance of two cards.',
      description:
        'Increases the balance of the paymentmethod by the full amount left on the source paymentmethod',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(StoredValueBalanceMergeRequestSchema)
    .output(StoredValueBalanceMergeResponseSchema),
  postVoidTransaction: oc
    .route({
      method: 'POST',
      path: '/voidTransaction',
      tags: ['General'],
      summary: 'Voids a transaction.',
      description: 'Voids the referenced stored value transaction.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(StoredValueVoidRequestSchema)
    .output(StoredValueVoidResponseSchema),
}
