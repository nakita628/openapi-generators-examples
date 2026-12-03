import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  IndicesValidateQueryIndicesValidationExplanationSchema,
  TypesExpandWildcardsSchema,
  TypesQueryDslOperatorSchema,
  TypesQueryDslQueryContainerSchema,
  TypesRoutingSchema,
  TypesShardStatisticsSchema,
} from '../components'

export const getValidateQuery = os
  .route({
    method: 'GET',
    path: '/_validate/query',
    tags: ['indices'],
    summary: 'Validate a query',
    description:
      'Validates a query without running it.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`,`manage`\n',
  })
  .input(
    type({
      'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'all_shards?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'analyzer?': type('string'),
      'analyze_wildcard?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'default_operator?': TypesQueryDslOperatorSchema,
      'df?': type('string'),
      'expand_wildcards?': TypesExpandWildcardsSchema,
      'explain?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ignore_unavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'lenient?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'rewrite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'q?': type('string'),
      'routing?': TypesRoutingSchema,
      'query?': TypesQueryDslQueryContainerSchema.describe(
        'Query in the Lucene query string syntax.',
      ),
    }),
  )
  .output(
    type({
      'explanations?': type(IndicesValidateQueryIndicesValidationExplanationSchema).array(),
      '_shards?': TypesShardStatisticsSchema,
      valid: 'boolean',
      'error?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postValidateQuery = os
  .route({
    method: 'POST',
    path: '/_validate/query',
    tags: ['indices'],
    summary: 'Validate a query',
    description:
      'Validates a query without running it.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`,`manage`\n',
  })
  .input(
    type({
      'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'all_shards?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'analyzer?': type('string'),
      'analyze_wildcard?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'default_operator?': TypesQueryDslOperatorSchema,
      'df?': type('string'),
      'expand_wildcards?': TypesExpandWildcardsSchema,
      'explain?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ignore_unavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'lenient?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'rewrite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'q?': type('string'),
      'routing?': TypesRoutingSchema,
      'query?': TypesQueryDslQueryContainerSchema.describe(
        'Query in the Lucene query string syntax.',
      ),
    }),
  )
  .output(
    type({
      'explanations?': type(IndicesValidateQueryIndicesValidationExplanationSchema).array(),
      '_shards?': TypesShardStatisticsSchema,
      valid: 'boolean',
      'error?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
