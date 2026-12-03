import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PortConvertLayer3InputRequestIpsInnerSchema,
  PortSchema,
  PortVlanAssignmentBatchCreateInputVlanAssignmentsInnerSchema,
  PortVlanAssignmentBatchListSchema,
  PortVlanAssignmentBatchSchema,
  PortVlanAssignmentListSchema,
  PortVlanAssignmentSchema,
} from '../components'

const t = initTRPC.create()

export const portsRouter = t.router({
  getPortsId: t.procedure
    .input(z.object({ id: z.uuid(), include: z.array(z.string()).exactOptional() }))
    .output(PortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortsIdAssign: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        vnid: z
          .string()
          .meta({
            description:
              'Virtual Network ID. May be the UUID of the Virtual Network record, or the VLAN value itself.\n',
            examples: ['1001'],
          })
          .exactOptional(),
      }),
    )
    .output(PortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortsIdBond: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        bulk_enable: z.boolean().exactOptional(),
        include: z.array(z.string()).exactOptional(),
      }),
    )
    .output(PortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortsIdConvertLayer2: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        vnid: z
          .string()
          .meta({
            description:
              'Virtual Network ID. May be the UUID of the Virtual Network record, or the VLAN value itself.\n',
            examples: ['1001'],
          })
          .exactOptional(),
      }),
    )
    .output(PortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortsIdConvertLayer3: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        request_ips: z.array(PortConvertLayer3InputRequestIpsInnerSchema).exactOptional(),
      }),
    )
    .output(PortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortsIdDisbond: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        bulk_disable: z.boolean().exactOptional(),
        include: z.array(z.string()).exactOptional(),
      }),
    )
    .output(PortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortsIdNativeVlan: t.procedure
    .input(
      z.object({ id: z.uuid(), vnid: z.string(), include: z.array(z.string()).exactOptional() }),
    )
    .output(PortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePortsIdNativeVlan: t.procedure
    .input(z.object({ id: z.uuid(), include: z.array(z.string()).exactOptional() }))
    .output(PortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortsIdUnassign: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        vnid: z
          .string()
          .meta({
            description:
              'Virtual Network ID. May be the UUID of the Virtual Network record, or the VLAN value itself.\n',
            examples: ['1001'],
          })
          .exactOptional(),
      }),
    )
    .output(PortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortsIdVlanAssignments: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).default(['port', 'virtual_network']).exactOptional(),
      }),
    )
    .output(PortVlanAssignmentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortsIdVlanAssignmentsAssignmentId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        assignment_id: z.uuid(),
        include: z.array(z.string()).default(['port', 'virtual_network']).exactOptional(),
      }),
    )
    .output(PortVlanAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortsIdVlanAssignmentsBatches: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(PortVlanAssignmentBatchListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortsIdVlanAssignmentsBatches: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        vlan_assignments: z
          .array(PortVlanAssignmentBatchCreateInputVlanAssignmentsInnerSchema)
          .exactOptional(),
      }),
    )
    .output(PortVlanAssignmentBatchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortsIdVlanAssignmentsBatchesBatchId: t.procedure
    .input(
      z.object({ id: z.uuid(), batch_id: z.uuid(), include: z.array(z.string()).exactOptional() }),
    )
    .output(PortVlanAssignmentBatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
