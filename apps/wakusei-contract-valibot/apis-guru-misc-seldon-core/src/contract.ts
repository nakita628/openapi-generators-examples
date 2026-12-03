import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { FeedbackSchema, SeldonMessageListSchema, SeldonMessageSchema } from './components'

export const contract = {
  getAggregate: oc
    .route({
      method: 'GET',
      path: '/aggregate',
      tags: ['Internal'],
      successDescription: 'A successful response.',
    })
    .input(v.object({ body: SeldonMessageListSchema }))
    .output(SeldonMessageSchema),
  postAggregate: oc
    .route({
      method: 'POST',
      path: '/aggregate',
      tags: ['Internal'],
      successDescription: 'A successful response.',
    })
    .output(SeldonMessageSchema),
  getPredict: oc
    .route({
      method: 'GET',
      path: '/predict',
      tags: ['Internal'],
      successDescription: 'A successful response.',
    })
    .input(v.object({ json: SeldonMessageSchema }))
    .output(SeldonMessageSchema),
  postPredict: oc
    .route({
      method: 'POST',
      path: '/predict',
      tags: ['Internal'],
      successDescription: 'A successful response.',
    })
    .output(SeldonMessageSchema),
  getRoute: oc
    .route({
      method: 'GET',
      path: '/route',
      tags: ['Internal'],
      successDescription: 'A successful response.',
    })
    .input(v.object({ json: SeldonMessageSchema }))
    .output(SeldonMessageSchema),
  postRoute: oc
    .route({
      method: 'POST',
      path: '/route',
      tags: ['Internal'],
      successDescription: 'A successful response.',
    })
    .output(SeldonMessageSchema),
  getSendFeedback: oc
    .route({
      method: 'GET',
      path: '/send-feedback',
      tags: ['Internal'],
      successDescription: 'A successful response.',
    })
    .input(v.object({ json: FeedbackSchema }))
    .output(SeldonMessageSchema),
  postSendFeedback: oc
    .route({
      method: 'POST',
      path: '/send-feedback',
      tags: ['Internal'],
      successDescription: 'A successful response.',
    })
    .output(SeldonMessageSchema),
  getTransformInput: oc
    .route({
      method: 'GET',
      path: '/transform-input',
      tags: ['Internal'],
      successDescription: 'A successful response.',
    })
    .input(v.object({ json: SeldonMessageSchema }))
    .output(SeldonMessageSchema),
  postTransformInput: oc
    .route({
      method: 'POST',
      path: '/transform-input',
      tags: ['Internal'],
      successDescription: 'A successful response.',
    })
    .output(SeldonMessageSchema),
  getTransformOutput: oc
    .route({
      method: 'GET',
      path: '/transform-output',
      tags: ['Internal'],
      successDescription: 'A successful response.',
    })
    .input(v.object({ json: SeldonMessageSchema }))
    .output(SeldonMessageSchema),
  postTransformOutput: oc
    .route({
      method: 'POST',
      path: '/transform-output',
      tags: ['Internal'],
      successDescription: 'A successful response.',
    })
    .output(SeldonMessageSchema),
}
