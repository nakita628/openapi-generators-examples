import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getV1OutputFormat: oc
    .route({
      method: 'GET',
      path: '/v1.{output_format}',
      summary: 'Return a full list of laws and incentives that match your query.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        output_format: type("'json' | 'xml' | 'csv'"),
        api_key: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'jurisdiction?': type('string'),
        'technology?': type('string'),
        'incentive_type?': type('string'),
        'regulation_type?': type('string'),
        'user_type?': type('string'),
        'poc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'recent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'law_type?': type('string'),
        'keyword?': type('string'),
        'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getV1CategoryListOutputFormat: oc
    .route({
      method: 'GET',
      path: '/v1/category-list.{output_format}',
      summary: 'Return the law categories for a given category type.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        output_format: type("'json' | 'xml'"),
        api_key: type('string'),
        'type?': type("'tech' | 'user' | 'regulation' | 'incentive'"),
      }),
    ),
  getV1PocsOutputFormat: oc
    .route({
      method: 'GET',
      path: '/v1/pocs.{output_format}',
      summary: 'Get the points of contact for a given jurisdiction.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        output_format: type("'json' | 'xml'"),
        api_key: type('string'),
        jurisdiction: type('string'),
      }),
    ),
  getV1IdOutputFormat: oc
    .route({
      method: 'GET',
      path: '/v1/{id}.{output_format}',
      summary: "Fetch the details of a specific law given the law's ID.",
      successDescription: 'Successful request',
    })
    .input(
      type({
        output_format: type("'json' | 'xml'"),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        api_key: type('string'),
        'poc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
}
