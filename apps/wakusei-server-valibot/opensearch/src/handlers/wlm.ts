import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CommonStringOrStringArraySchema,
  WlmCommonQueryGroupResponseSchema,
  WlmCommonResiliencyModeSchema,
  WlmCommonResourceLimitsSchemaSchema,
} from '../components'

export const getWlmQueryGroup = os
  .route({
    method: 'GET',
    path: '/_wlm/query_group',
    description:
      'Retrieves the specified query group. If no query group is specified, all query groups in the cluster are retrieved.',
  })
  .input(
    v.object({
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(v.partial(v.object({ query_groups: v.array(WlmCommonQueryGroupResponseSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWlmQueryGroup = os
  .route({
    method: 'PUT',
    path: '/_wlm/query_group',
    description: 'Creates a new query group and sets the resource limits for the new query group.',
  })
  .input(
    v.object({
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
      name: v.string(),
      resiliency_mode: WlmCommonResiliencyModeSchema,
      resource_limits: v.union([
        v.object({ memory: v.number(), cpu: v.optional(v.number()) }),
        v.object({ memory: v.optional(v.number()), cpu: v.number() }),
      ]),
    }),
  )
  .output(WlmCommonQueryGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWlmQueryGroupName = os
  .route({
    method: 'GET',
    path: '/_wlm/query_group/{name}',
    description:
      'Retrieves the specified query group. If no query group is specified, all query groups in the cluster are retrieved.',
  })
  .input(
    v.object({
      name: v.string(),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(v.partial(v.object({ query_groups: v.array(WlmCommonQueryGroupResponseSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWlmQueryGroupName = os
  .route({
    method: 'PUT',
    path: '/_wlm/query_group/{name}',
    description: 'Updates the specified query group.',
  })
  .input(
    v.object({
      name: v.string(),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
      resiliency_mode: v.optional(WlmCommonResiliencyModeSchema),
      resource_limits: v.optional(WlmCommonResourceLimitsSchemaSchema),
    }),
  )
  .output(WlmCommonQueryGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWlmQueryGroupName = os
  .route({
    method: 'DELETE',
    path: '/_wlm/query_group/{name}',
    description: 'Deletes the specified query group.',
  })
  .input(
    v.object({
      name: v.string(),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(v.partial(v.object({ acknowledged: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
