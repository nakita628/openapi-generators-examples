import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { DefaultDataSchema, MetaSchema, SeldonMessageSchema, StatusSchema } from './components'

export const contract = {
  postSeldonNamespaceDeploymentApiV10Feedback: oc
    .route({
      method: 'POST',
      path: '/seldon/{namespace}/{deployment}/api/v1.0/feedback',
      tags: ['External Ambassador API'],
      successDescription: 'A successful response.',
    })
    .input(
      v.object({
        namespace: v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
        deployment: v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
        request: v.optional(SeldonMessageSchema),
        response: v.optional(SeldonMessageSchema),
        reward: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        truth: v.optional(SeldonMessageSchema),
      }),
    )
    .output(SeldonMessageSchema),
  postSeldonNamespaceDeploymentApiV10Predictions: oc
    .route({
      method: 'POST',
      path: '/seldon/{namespace}/{deployment}/api/v1.0/predictions',
      tags: ['External Ambassador API'],
      successDescription: 'A successful response.',
    })
    .input(
      v.object({
        namespace: v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
        deployment: v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
        binData: v.optional(v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152))),
        data: v.optional(DefaultDataSchema),
        meta: v.optional(MetaSchema),
        status: v.optional(StatusSchema),
        strData: v.optional(v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152))),
      }),
    )
    .output(SeldonMessageSchema),
}
