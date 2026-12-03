import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonAcknowledgedResponseBaseSchema,
  CommonDurationSchema,
  CommonIdSchema,
  CommonInlineScriptSchema,
  CommonNameSchema,
  CommonStoredScriptSchema,
  CommonStringOrStringArraySchema,
  CommonTResultSchema,
  CoreScriptsPainlessExecutePainlessContextSetupSchema,
} from '../components'

export const getScriptsId = os
  .route({ method: 'GET', path: '/_scripts/{id}', description: 'Returns a script.' })
  .input(
    z.object({
      id: CommonIdSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      _id: CommonIdSchema,
      found: z.boolean(),
      script: CommonStoredScriptSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScriptsId = os
  .route({ method: 'POST', path: '/_scripts/{id}', description: 'Creates or updates a script.' })
  .input(
    z.object({
      id: CommonIdSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      context: z.string().exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      script: CommonStoredScriptSchema,
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putScriptsId = os
  .route({ method: 'PUT', path: '/_scripts/{id}', description: 'Creates or updates a script.' })
  .input(
    z.object({
      id: CommonIdSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      context: z.string().exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      script: CommonStoredScriptSchema,
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteScriptsId = os
  .route({ method: 'DELETE', path: '/_scripts/{id}', description: 'Deletes a script.' })
  .input(
    z.object({
      id: CommonIdSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScriptsIdContext = os
  .route({
    method: 'POST',
    path: '/_scripts/{id}/{context}',
    description: 'Creates or updates a script.',
  })
  .input(
    z.object({
      context: CommonNameSchema,
      id: CommonIdSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      script: CommonStoredScriptSchema,
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putScriptsIdContext = os
  .route({
    method: 'PUT',
    path: '/_scripts/{id}/{context}',
    description: 'Creates or updates a script.',
  })
  .input(
    z.object({
      context: CommonNameSchema,
      id: CommonIdSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      script: CommonStoredScriptSchema,
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScriptsPainlessExecute = os
  .route({
    method: 'GET',
    path: '/_scripts/painless/_execute',
    description: 'Allows an arbitrary script to be executed and a result to be returned.',
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      context: z
        .string()
        .meta({ description: 'The context that the script should run in.' })
        .exactOptional(),
      context_setup: CoreScriptsPainlessExecutePainlessContextSetupSchema.exactOptional(),
      script: CommonInlineScriptSchema.exactOptional(),
    }),
  )
  .output(z.object({ result: CommonTResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScriptsPainlessExecute = os
  .route({
    method: 'POST',
    path: '/_scripts/painless/_execute',
    description: 'Allows an arbitrary script to be executed and a result to be returned.',
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      context: z
        .string()
        .meta({ description: 'The context that the script should run in.' })
        .exactOptional(),
      context_setup: CoreScriptsPainlessExecutePainlessContextSetupSchema.exactOptional(),
      script: CommonInlineScriptSchema.exactOptional(),
    }),
  )
  .output(z.object({ result: CommonTResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
