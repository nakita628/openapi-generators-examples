import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
        }),
      ),
    )
    .output(ListInputsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInputs: t.procedure
    .input(
      v.object({
        inputName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z][a-zA-Z0-9_]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('The name you want to give to the input.'),
        ),
        inputDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('A brief description of the input.'),
          ),
        ),
        inputDefinition: v.pipe(
          v.partial(
            v.object({
              attributes: v.intersect([
                AttributesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload, and those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors that monitor this input. ',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The definition of the input.'),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('Metadata that can be used to manage the input.'),
          ),
        ),
      }),
    )
    .output(CreateInputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInputsInputName: t.procedure
    .input(
      v.object({
        inputName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z][a-zA-Z0-9_]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DescribeInputResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInputsInputName: t.procedure
    .input(
      v.object({
        inputName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z][a-zA-Z0-9_]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        inputDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('A brief description of the input.'),
          ),
        ),
        inputDefinition: v.pipe(
          v.partial(
            v.object({
              attributes: v.intersect([
                AttributesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload, and those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors that monitor this input. ',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The definition of the input.'),
        ),
      }),
    )
    .output(UpdateInputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInputsInputName: t.procedure
    .input(
      v.object({
        inputName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z][a-zA-Z0-9_]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DeleteInputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
