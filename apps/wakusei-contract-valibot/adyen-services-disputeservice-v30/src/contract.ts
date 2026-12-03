import { oc } from '@orpc/contract'
import {
  AcceptDisputeRequestSchema,
  AcceptDisputeResponseSchema,
  DefendDisputeRequestSchema,
  DefendDisputeResponseSchema,
  DefenseReasonsRequestSchema,
  DefenseReasonsResponseSchema,
  DeleteDefenseDocumentRequestSchema,
  DeleteDefenseDocumentResponseSchema,
  SupplyDefenseDocumentRequestSchema,
  SupplyDefenseDocumentResponseSchema,
} from './components'

export const contract = {
  postAcceptDispute: oc
    .route({
      method: 'POST',
      path: '/acceptDispute',
      tags: ['General'],
      summary: 'Accept a dispute',
      description: 'Accepts a specific dispute.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(AcceptDisputeRequestSchema)
    .output(AcceptDisputeResponseSchema),
  postDefendDispute: oc
    .route({
      method: 'POST',
      path: '/defendDispute',
      tags: ['General'],
      summary: 'Defend a dispute',
      description: 'Defends a specific dispute.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(DefendDisputeRequestSchema)
    .output(DefendDisputeResponseSchema),
  postDeleteDisputeDefenseDocument: oc
    .route({
      method: 'POST',
      path: '/deleteDisputeDefenseDocument',
      tags: ['General'],
      summary: 'Delete a defense document',
      description: 'Deletes a specific dispute defense document that was supplied earlier.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(DeleteDefenseDocumentRequestSchema)
    .output(DeleteDefenseDocumentResponseSchema),
  postRetrieveApplicableDefenseReasons: oc
    .route({
      method: 'POST',
      path: '/retrieveApplicableDefenseReasons',
      tags: ['General'],
      summary: 'Get applicable defense reasons',
      description: 'Returns a list of all applicable defense reasons to defend a specific dispute.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(DefenseReasonsRequestSchema)
    .output(DefenseReasonsResponseSchema),
  postSupplyDefenseDocument: oc
    .route({
      method: 'POST',
      path: '/supplyDefenseDocument',
      tags: ['General'],
      summary: 'Supply a defense document',
      description: 'Supplies a specific dispute defense document.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(SupplyDefenseDocumentRequestSchema)
    .output(SupplyDefenseDocumentResponseSchema),
}
