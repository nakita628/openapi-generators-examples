import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortsIdAssign: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          vnid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Virtual Network ID. May be the UUID of the Virtual Network record, or the VLAN value itself.\n',
              jsonSchemaExamples: ['1001'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortsIdBond: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          bulk_enable: Schema.optionalKey(Schema.Boolean),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortsIdConvertLayer2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          vnid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Virtual Network ID. May be the UUID of the Virtual Network record, or the VLAN value itself.\n',
              jsonSchemaExamples: ['1001'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortsIdConvertLayer3: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          request_ips: Schema.optionalKey(
            Schema.Array(PortConvertLayer3InputRequestIpsInnerSchema),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortsIdDisbond: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          bulk_disable: Schema.optionalKey(Schema.Boolean),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortsIdNativeVlan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          vnid: Schema.String,
          include: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePortsIdNativeVlan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortsIdUnassign: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          vnid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Virtual Network ID. May be the UUID of the Virtual Network record, or the VLAN value itself.\n',
              jsonSchemaExamples: ['1001'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortsIdVlanAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          include: Schema.Array(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed(['port', 'virtual_network'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortVlanAssignmentListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortsIdVlanAssignmentsAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          assignment_id: Schema.String.check(Schema.isUUID()),
          include: Schema.Array(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed(['port', 'virtual_network'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortVlanAssignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortsIdVlanAssignmentsBatches: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(PortVlanAssignmentBatchListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortsIdVlanAssignmentsBatches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          vlan_assignments: Schema.optionalKey(
            Schema.Array(PortVlanAssignmentBatchCreateInputVlanAssignmentsInnerSchema),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortVlanAssignmentBatchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortsIdVlanAssignmentsBatchesBatchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          batch_id: Schema.String.check(Schema.isUUID()),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortVlanAssignmentBatchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
