import * as z from 'zod'

export const ErrorResponseSchema = z.object({
  error: z.string().meta({ description: 'Error message.' }),
})

export type ErrorResponseSchema = z.infer<typeof ErrorResponseSchema>

export const ExecuteRequestSchema = z
  .object({
    instructions: z
      .string()
      .meta({ description: 'Plain english instructions. Provide as much detail as possible.' }),
    preview_only: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If true, we will not execute the action, but will return the params of the preview.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This extends from ExecuteRequestBase to add the preview_only option.\n\n(1) Providers who allow side effects or (2) actions that do not have a side effect should use this class.',
  })

export type ExecuteRequestSchema = z.infer<typeof ExecuteRequestSchema>

export const ExecuteResponseSchema = z
  .object({
    action_used: z.string().meta({ description: 'The name of the action that was executed.' }),
    error: z
      .string()
      .meta({ description: 'The error message if the execution failed.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The id of the execution log.' }),
    input_params: z
      .object({})
      .meta({ description: 'The params we used / will use to execute the action.' }),
    result: z
      .object({})
      .meta({
        description:
          'A trimmed down result of the first item of the full results. Ideal for humans and language models!',
      })
      .exactOptional(),
    review_url: z
      .string()
      .meta({
        description:
          'The URL to run the action or review the AI choices the AI made for input_params given instructions.',
      }),
    status: z
      .enum(['success', 'error', 'empty', 'preview'])
      .default('success')
      .meta({ description: 'The status of the execution.' })
      .exactOptional(),
  })
  .meta({ description: 'This is a summary of the results given the action that was executed.' })

export type ExecuteResponseSchema = z.infer<typeof ExecuteResponseSchema>

export const ExposedActionSchemaSchema = z.object({
  description: z.string().meta({ description: 'Description of the action.' }),
  id: z.string().meta({ description: 'The unique ID of the exposed action.' }),
  operation_id: z.string().meta({ description: 'The operation ID of the exposed action.' }),
  params: z.object({}).meta({ description: 'Available hint fields for the action.' }),
})

export type ExposedActionSchemaSchema = z.infer<typeof ExposedActionSchemaSchema>

export const ExposedActionResponseSchemaSchema = z.object({
  configuration_link: z.string().meta({ description: 'URL to configure and expose more actions.' }),
  results: z.array(ExposedActionSchemaSchema),
})

export type ExposedActionResponseSchemaSchema = z.infer<typeof ExposedActionResponseSchemaSchema>
