import { os } from '@orpc/server'
import * as z from 'zod'
import { CommonIdSchema, CommonStringOrStringArraySchema } from '../components'

export const getRenderTemplate = os
  .route({
    method: 'GET',
    path: '/_render/template',
    description: 'Allows to use the Mustache language to pre-render a search definition.',
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      id: CommonIdSchema.exactOptional(),
      params: z
        .any()
        .meta({
          description:
            'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ template_output: z.any() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRenderTemplate = os
  .route({
    method: 'POST',
    path: '/_render/template',
    description: 'Allows to use the Mustache language to pre-render a search definition.',
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      id: CommonIdSchema.exactOptional(),
      params: z
        .any()
        .meta({
          description:
            'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ template_output: z.any() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRenderTemplateId = os
  .route({
    method: 'GET',
    path: '/_render/template/{id}',
    description: 'Allows to use the Mustache language to pre-render a search definition.',
  })
  .input(
    z.object({
      id: CommonIdSchema,
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      params: z
        .any()
        .meta({
          description:
            'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ template_output: z.any() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRenderTemplateId = os
  .route({
    method: 'POST',
    path: '/_render/template/{id}',
    description: 'Allows to use the Mustache language to pre-render a search definition.',
  })
  .input(
    z.object({
      id: CommonIdSchema,
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      params: z
        .any()
        .meta({
          description:
            'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ template_output: z.any() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
