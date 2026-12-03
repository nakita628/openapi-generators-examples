import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getV1OutputFormat: oc
    .route({
      method: 'GET',
      path: '/v1.{output_format}',
      summary: 'Return a full list of laws and incentives that match your query.',
      successDescription: 'Successful request',
    })
    .input(
      v.object({
        output_format: v.optional(v.picklist(['json', 'xml', 'csv']), 'json'),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        jurisdiction: v.optional(v.string()),
        technology: v.optional(v.string()),
        incentive_type: v.optional(v.string()),
        regulation_type: v.optional(v.string()),
        user_type: v.optional(v.string()),
        poc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        recent: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        expired: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        law_type: v.optional(v.string()),
        keyword: v.optional(v.string()),
        local: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        output_format: v.optional(v.picklist(['json', 'xml']), 'json'),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        type: v.optional(v.picklist(['tech', 'user', 'regulation', 'incentive'])),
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
      v.object({
        output_format: v.optional(v.picklist(['json', 'xml']), 'json'),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        jurisdiction: v.string(),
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
      v.object({
        output_format: v.optional(v.picklist(['json', 'xml']), 'json'),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        poc: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        expired: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
}
