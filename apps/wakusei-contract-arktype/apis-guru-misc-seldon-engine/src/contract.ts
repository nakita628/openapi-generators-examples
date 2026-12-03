import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        namespace: type('string')
          .and(/^.{1,2097152}/)
          .narrow(
            (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
          ),
        deployment: type('string')
          .and(/^.{1,2097152}/)
          .narrow(
            (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
          ),
        'request?': SeldonMessageSchema,
        'response?': SeldonMessageSchema,
        'reward?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'truth?': SeldonMessageSchema,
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
      type({
        namespace: type('string')
          .and(/^.{1,2097152}/)
          .narrow(
            (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
          ),
        deployment: type('string')
          .and(/^.{1,2097152}/)
          .narrow(
            (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
          ),
        'binData?': type('string')
          .and(/^.{1,2097152}/)
          .narrow(
            (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
          ),
        'data?': DefaultDataSchema,
        'meta?': MetaSchema,
        'status?': StatusSchema,
        'strData?': type('string')
          .and(/^.{1,2097152}/)
          .narrow(
            (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
          ),
      }),
    )
    .output(SeldonMessageSchema),
}
