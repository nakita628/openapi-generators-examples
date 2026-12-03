import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DataflowEndpointGroupIdResponseSchema,
  EndpointDetailsSchema,
  GetDataflowEndpointGroupResponseSchema,
  ListDataflowEndpointGroupsResponseSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const dataflowEndpointGroupRouter = t.router({
  getDataflowEndpointGroup: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(0).max(100).exactOptional(),
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9-\/+_.=]+$/)
          .min(3)
          .max(1000)
          .exactOptional(),
      }),
    )
    .output(ListDataflowEndpointGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataflowEndpointGroup: t.procedure
    .input(
      z.object({
        contactPostPassDurationSeconds: z
          .int()
          .min(120)
          .max(480)
          .meta({
            description:
              'Amount of time, in seconds, after a contact ends that the Ground Station Dataflow Endpoint Group will be in a <code>POSTPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>POSTPASS</code> state.',
          })
          .exactOptional(),
        contactPrePassDurationSeconds: z
          .int()
          .min(120)
          .max(480)
          .meta({
            description:
              'Amount of time, in seconds, before a contact starts that the Ground Station Dataflow Endpoint Group will be in a <code>PREPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>PREPASS</code> state.',
          })
          .exactOptional(),
        endpointDetails: z
          .array(EndpointDetailsSchema)
          .min(0)
          .max(500)
          .meta({
            description: 'Endpoint details of each endpoint in the dataflow endpoint group.',
          }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Tags of a dataflow endpoint group.' })
          .exactOptional(),
      }),
    )
    .output(DataflowEndpointGroupIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataflowEndpointGroupDataflowEndpointGroupId: t.procedure
    .input(
      z.object({
        dataflowEndpointGroupId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
      }),
    )
    .output(GetDataflowEndpointGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataflowEndpointGroupDataflowEndpointGroupId: t.procedure
    .input(
      z.object({
        dataflowEndpointGroupId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
      }),
    )
    .output(DataflowEndpointGroupIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
