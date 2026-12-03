import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { DiskSnapshotSchema, DiskWithCursorSchema, InstanceIdSchema } from '../components'

const t = initTRPC.create()

export const disksRouter = t.router({
  getDisks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.optionalKey(Schema.Array(Schema.String)),
          diskId: Schema.optionalKey(Schema.Array(Paths1disks1DiskIdParameters0Schema)),
          name: Schema.optionalKey(Schema.Array(Schema.String)),
          createdBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          createdAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updatedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updatedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          serviceId: Schema.optionalKey(Schema.Array(Schema.String)),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DiskWithCursorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDisks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          sizeGB: Schema.Number.check(Schema.isInt()),
          mountPath: Schema.String,
          serviceId: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Paths1disks1DiskIdParameters0Schema,
          name: Schema.String,
          sizeGB: Schema.Number.check(Schema.isInt()),
          mountPath: Schema.String,
          serviceId: Schema.optionalKey(Schema.String),
          createdAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDisksDiskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          diskId: Schema.String.check(Schema.isPattern(/^dsk-[0-9a-z]{20}$/)).annotate({
            jsonSchemaExamples: ['dsk-cph1rs3idesc73a2b2mg'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Paths1disksPostResponses201ContentApplication1jsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDisksDiskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          diskId: Schema.String.check(Schema.isPattern(/^dsk-[0-9a-z]{20}$/)).annotate({
            jsonSchemaExamples: ['dsk-cph1rs3idesc73a2b2mg'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDisksDiskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          diskId: Schema.String.check(Schema.isPattern(/^dsk-[0-9a-z]{20}$/)).annotate({
            jsonSchemaExamples: ['dsk-cph1rs3idesc73a2b2mg'],
          }),
          name: Schema.optionalKey(Schema.String),
          sizeGB: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          mountPath: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Paths1disksPostResponses201ContentApplication1jsonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDisksDiskIdSnapshots: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ diskId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(DiskSnapshotSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDisksDiskIdSnapshotsRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          diskId: Schema.String,
          snapshotKey: Schema.String,
          instanceId: Schema.optionalKey(InstanceIdSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Paths1disksPostResponses201ContentApplication1jsonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
