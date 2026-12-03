import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const logsRouter = t.router({
  getLogs: t.procedure
    .input(
      z.object({
        ownerId: z.string(),
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        direction: z.enum(['forward', 'backward']).default('backward').exactOptional(),
        resource: z.array(z.string()).exactOptional(),
        project: z.string().exactOptional(),
        environment: z.string().exactOptional(),
        region: z.string().exactOptional(),
        instance: z.array(z.string()).exactOptional(),
        host: z.array(z.string()).exactOptional(),
        statusCode: z.array(z.string()).exactOptional(),
        method: z.array(z.string()).exactOptional(),
        task: z.array(z.string()).exactOptional(),
        taskRun: z.array(z.string()).exactOptional(),
        sandbox: z.array(z.string()).exactOptional(),
        build: z.array(z.string()).exactOptional(),
        level: z.array(z.string()).exactOptional(),
        type: z.array(z.string()).exactOptional(),
        text: z.array(z.string()).exactOptional(),
        path: z.array(z.string()).exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          hasMore: z.boolean().meta({ description: 'True if there are more logs to fetch' }),
          nextStartTime: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The start time to use in the next query to fetch the next set of logs',
              examples: ['2021-07-15T07:20:05.777035-07:00'],
            }),
          nextEndTime: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The end time to use in the next query to fetch the next set of logs',
              examples: ['2021-07-15T07:20:05.777035-07:00'],
            }),
          logs: z.array(Paths1logs1subscribeGetResponses101ContentApplication1jsonSchema),
        })
        .meta({ description: 'A run of a cron job' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsSubscribe: t.procedure
    .input(
      z.object({
        ownerId: z.string(),
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsValues: t.procedure
    .input(
      z.object({
        ownerId: z.string(),
        label: z.enum(['instance', 'host', 'statusCode', 'method', 'level', 'type']),
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsStreamsOwnerOwnerId: t.procedure
    .input(z.object({ ownerId: z.string() }))
    .output(
      z
        .object({
          ownerId: z.string().meta({ description: 'The ID of the owner.' }).exactOptional(),
          endpoint: z
            .string()
            .meta({ description: 'The endpoint to stream logs to.' })
            .exactOptional(),
          preview: z
            .lazy(
              () =>
                Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesPreview,
            )
            .exactOptional(),
        })
        .meta({ description: 'Owner log stream settings' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLogsStreamsOwnerOwnerId: t.procedure
    .input(
      z.object({
        ownerId: z.string(),
        endpoint: z
          .string()
          .meta({ description: 'The endpoint to stream logs to.' })
          .exactOptional(),
        token: z
          .string()
          .meta({ description: 'The optional token to authenticate the log stream.' })
          .exactOptional(),
        preview: z
          .enum(['send', 'drop'])
          .meta({ description: 'Whether to send logs or drop them.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLogsStreamsOwnerOwnerId: t.procedure
    .input(z.object({ ownerId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsStreamsResource: t.procedure
    .input(
      z.object({
        ownerId: z.array(z.string()).exactOptional(),
        logStreamId: z.array(z.string()).exactOptional(),
        resourceId: z.array(z.string()).exactOptional(),
        setting: z
          .array(
            z.enum(['send', 'drop']).meta({ description: 'Whether to send logs or drop them.' }),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(
      z.array(Paths1logs1streams1resource1ResourceIdGetResponses200ContentApplication1jsonSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsStreamsResourceResourceId: t.procedure
    .input(z.object({ resourceId: z.string() }))
    .output(
      z
        .object({
          resourceId: z.string().meta({ description: 'The ID of the resource.' }).exactOptional(),
          endpoint: z
            .string()
            .meta({
              description:
                'The endpoint to stream logs to. Must be present if setting is send. Cannot be present if setting is drop.',
            })
            .exactOptional(),
          setting: z
            .lazy(() => Paths1logs1streams1resourceGetParameters3SchemaItems)
            .exactOptional(),
        })
        .meta({ description: 'Resource log stream overrides' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLogsStreamsResourceResourceId: t.procedure
    .input(
      z.object({
        resourceId: z.string(),
        endpoint: z
          .lazy(
            () =>
              Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesEndpoint,
          )
          .exactOptional(),
        token: z
          .lazy(
            () =>
              Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesToken,
          )
          .exactOptional(),
        setting: z.lazy(() => Paths1logs1streams1resourceGetParameters3SchemaItems),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLogsStreamsResourceResourceId: t.procedure
    .input(z.object({ resourceId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
