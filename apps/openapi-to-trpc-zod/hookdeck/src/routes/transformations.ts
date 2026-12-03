import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  OperatorsSchema,
  TransformationExecutionPaginatedResultSchema,
  TransformationExecutionSchema,
  TransformationExecutorOutputSchema,
  TransformationPaginatedResultSchema,
  TransformationSchema,
} from '../components'

const t = initTRPC.create()

export const transformationsRouter = t.router({
  getTransformations: t.procedure
    .input(
      z.object({
        id: z
          .union([z.string().max(255), z.array(z.string().max(255))])
          .meta({ description: 'Filter by transformation IDs' })
          .exactOptional(),
        name: z
          .union([
            z
              .string()
              .regex(/^[A-z0-9-_]+$/)
              .max(155)
              .nullable(),
            OperatorsSchema,
          ])
          .meta({ description: 'Filter by transformation name' })
          .exactOptional(),
        order_by: z
          .union([z.literal('created_at'), z.array(z.literal('created_at')).length(2)])
          .meta({ description: 'Sort key(s)' })
          .exactOptional(),
        dir: z
          .union([z.enum(['asc', 'desc']), z.array(z.enum(['asc', 'desc'])).length(2)])
          .meta({ description: 'Sort direction(s)' })
          .exactOptional(),
        limit: z.int().min(0).max(255).meta({ description: 'Result set size' }).exactOptional(),
        next: z
          .string()
          .max(255)
          .meta({ description: 'The ID to provide in the query to get the next set of results' })
          .exactOptional(),
        prev: z
          .string()
          .max(255)
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    )
    .output(TransformationPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransformations: t.procedure
    .input(
      z.strictObject({
        name: z
          .string()
          .regex(/^[A-z0-9-_]+$/)
          .max(155)
          .meta({ description: 'A unique, human-friendly name for the transformation' }),
        code: z.string().meta({ description: 'JavaScript code to be executed as string' }),
        env: z
          .looseObject({})
          .refine((val) => Object.values(val).every((value) => z.string().safeParse(value).success))
          .meta({
            description: 'Key-value environment variables to be passed to the transformation',
          })
          .exactOptional(),
      }),
    )
    .output(TransformationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformations: t.procedure
    .input(
      z.strictObject({
        name: z
          .string()
          .regex(/^[A-z0-9-_]+$/)
          .max(155)
          .meta({ description: 'A unique, human-friendly name for the transformation' }),
        code: z.string().meta({ description: 'JavaScript code to be executed as string' }),
        env: z
          .looseObject({})
          .refine((val) => Object.values(val).every((value) => z.string().safeParse(value).success))
          .meta({
            description: 'Key-value environment variables to be passed to the transformation',
          })
          .exactOptional(),
      }),
    )
    .output(TransformationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransformationsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Transformation ID' }) }))
    .output(TransformationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransformationsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'Transformation ID' }),
        name: z
          .string()
          .regex(/^[A-z0-9-_]+$/)
          .max(155)
          .meta({ description: 'A unique, human-friendly name for the transformation' })
          .exactOptional(),
        code: z.string().meta({ description: 'JavaScript code to be executed' }).exactOptional(),
        env: z
          .looseObject({})
          .refine((val) => Object.values(val).every((value) => z.string().safeParse(value).success))
          .meta({
            description: 'Key-value environment variables to be passed to the transformation',
          })
          .exactOptional(),
      }),
    )
    .output(TransformationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransformationsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Transformation ID' }) }))
    .output(z.strictObject({ id: z.string().meta({ description: 'ID of the Transformation' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransformationsRun: t.procedure
    .input(
      z.strictObject({
        env: z
          .looseObject({})
          .refine((val) => Object.values(val).every((value) => z.string().safeParse(value).success))
          .meta({
            description: 'Key-value environment variables to be passed to the transformation',
          })
          .exactOptional(),
        webhook_id: z
          .string()
          .meta({ description: 'ID of the connection to use for the execution `context`' })
          .exactOptional(),
        code: z.string().meta({ description: 'JavaScript code to be executed' }).exactOptional(),
        transformation_id: z.string().meta({ description: 'Transformation ID' }).exactOptional(),
        request: z
          .strictObject({
            headers: z
              .looseObject({})
              .refine((val) =>
                Object.values(val).every((value) => z.string().safeParse(value).success),
              )
              .meta({ description: 'Headers of the request' }),
            body: z
              .union([z.strictObject({}), z.string()])
              .meta({ description: 'Body of the request' })
              .exactOptional(),
            path: z
              .string()
              .nullable()
              .meta({ description: 'Path of the request' })
              .exactOptional(),
            query: z
              .string()
              .nullable()
              .meta({ description: 'String representation of the query params of the request' })
              .exactOptional(),
            parsed_query: z
              .strictObject({})
              .meta({ description: 'JSON representation of the query params' })
              .exactOptional(),
          })
          .meta({ description: 'Request input to use for the transformation execution' })
          .exactOptional(),
        event_id: z.string().exactOptional(),
      }),
    )
    .output(TransformationExecutorOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransformationsIdExecutions: t.procedure
    .input(
      z.object({
        log_level: z
          .union([
            z.enum(['debug', 'info', 'warn', 'error', 'fatal']).nullable(),
            z.array(z.enum(['debug', 'info', 'warn', 'error', 'fatal']).nullable()),
          ])
          .meta({ description: 'Log level of the execution' })
          .exactOptional(),
        webhook_id: z
          .union([z.string().max(255), z.array(z.string().max(255))])
          .meta({ description: 'ID of the connection the execution was run for' })
          .exactOptional(),
        issue_id: z
          .union([z.string().max(255), z.array(z.string().max(255))])
          .meta({ description: 'ID of the associated issue' })
          .exactOptional(),
        created_at: z
          .union([z.iso.datetime({ offset: true }), OperatorsSchema])
          .meta({ description: "ISO date of the transformation's execution" })
          .exactOptional(),
        order_by: z
          .union([z.literal('created_at'), z.array(z.literal('created_at')).length(2)])
          .meta({ description: 'Sort key(s)' })
          .exactOptional(),
        dir: z
          .union([z.enum(['asc', 'desc']), z.array(z.enum(['asc', 'desc'])).length(2)])
          .meta({ description: 'Sort direction(s)' })
          .exactOptional(),
        limit: z.int().min(0).max(255).meta({ description: 'Result set size' }).exactOptional(),
        next: z
          .string()
          .max(255)
          .meta({ description: 'The ID to provide in the query to get the next set of results' })
          .exactOptional(),
        prev: z
          .string()
          .max(255)
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
        id: z.string().meta({ description: 'Transformation ID' }),
      }),
    )
    .output(TransformationExecutionPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransformationsIdExecutionsExecutionId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'Transformation ID' }),
        execution_id: z.string().meta({ description: 'Execution ID' }),
      }),
    )
    .output(TransformationExecutionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
