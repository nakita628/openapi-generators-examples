import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AttributesSchema,
  CreateInputResponseSchema,
  DeleteInputResponseSchema,
  DescribeInputResponseSchema,
  ListInputsResponseSchema,
  TagSchema,
  UpdateInputResponseSchema,
} from '../components'

const t = initTRPC.create()

export const inputsRouter = t.router({
  getInputs: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListInputsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInputs: t.procedure
    .input(
      z.object({
        inputName: z
          .string()
          .regex(/^[a-zA-Z][a-zA-Z0-9_]*$/)
          .min(1)
          .max(128)
          .meta({ description: 'The name you want to give to the input.' }),
        inputDescription: z
          .string()
          .max(128)
          .meta({ description: 'A brief description of the input.' })
          .exactOptional(),
        inputDefinition: z
          .object({
            attributes: z
              .intersection(
                AttributesSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload, and those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors that monitor this input. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The definition of the input.' }),
        tags: z
          .array(TagSchema)
          .meta({ description: 'Metadata that can be used to manage the input.' })
          .exactOptional(),
      }),
    )
    .output(CreateInputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInputsInputName: t.procedure
    .input(
      z.object({
        inputName: z
          .string()
          .regex(/^[a-zA-Z][a-zA-Z0-9_]*$/)
          .min(1)
          .max(128),
      }),
    )
    .output(DescribeInputResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInputsInputName: t.procedure
    .input(
      z.object({
        inputName: z
          .string()
          .regex(/^[a-zA-Z][a-zA-Z0-9_]*$/)
          .min(1)
          .max(128),
        inputDescription: z
          .string()
          .max(128)
          .meta({ description: 'A brief description of the input.' })
          .exactOptional(),
        inputDefinition: z
          .object({
            attributes: z
              .intersection(
                AttributesSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload, and those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors that monitor this input. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The definition of the input.' }),
      }),
    )
    .output(UpdateInputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInputsInputName: t.procedure
    .input(
      z.object({
        inputName: z
          .string()
          .regex(/^[a-zA-Z][a-zA-Z0-9_]*$/)
          .min(1)
          .max(128),
      }),
    )
    .output(DeleteInputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
