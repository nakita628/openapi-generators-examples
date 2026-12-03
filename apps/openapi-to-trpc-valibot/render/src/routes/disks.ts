import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DiskSnapshotSchema, DiskWithCursorSchema, InstanceIdSchema } from '../components'

const t = initTRPC.create()

export const disksRouter = t.router({
  getDisks: t.procedure
    .input(
      v.object({
        ownerId: v.optional(v.array(v.string())),
        diskId: v.optional(v.array(Paths1disks1DiskIdParameters0Schema)),
        name: v.optional(v.array(v.string())),
        createdBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        serviceId: v.optional(v.array(v.string())),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
          v.description('Defaults to 20'),
        ),
      }),
    )
    .output(v.array(DiskWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDisks: t.procedure
    .input(
      v.object({
        name: v.string(),
        sizeGB: v.pipe(v.number(), v.integer()),
        mountPath: v.string(),
        serviceId: v.string(),
      }),
    )
    .output(
      v.object({
        id: Paths1disks1DiskIdParameters0Schema,
        name: v.string(),
        sizeGB: v.pipe(v.number(), v.integer()),
        mountPath: v.string(),
        serviceId: v.optional(v.string()),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        updatedAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDisksDiskId: t.procedure
    .input(
      v.object({
        diskId: v.pipe(
          v.pipe(v.string(), v.regex(/^dsk-[0-9a-z]{20}$/)),
          v.metadata({ examples: ['dsk-cph1rs3idesc73a2b2mg'] }),
        ),
      }),
    )
    .output(Paths1disksPostResponses201ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDisksDiskId: t.procedure
    .input(
      v.object({
        diskId: v.pipe(
          v.pipe(v.string(), v.regex(/^dsk-[0-9a-z]{20}$/)),
          v.metadata({ examples: ['dsk-cph1rs3idesc73a2b2mg'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDisksDiskId: t.procedure
    .input(
      v.object({
        diskId: v.pipe(
          v.pipe(v.string(), v.regex(/^dsk-[0-9a-z]{20}$/)),
          v.metadata({ examples: ['dsk-cph1rs3idesc73a2b2mg'] }),
        ),
        name: v.optional(v.string()),
        sizeGB: v.optional(v.pipe(v.number(), v.integer())),
        mountPath: v.optional(v.string()),
      }),
    )
    .output(Paths1disksPostResponses201ContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDisksDiskIdSnapshots: t.procedure
    .input(v.object({ diskId: v.string() }))
    .output(v.array(DiskSnapshotSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDisksDiskIdSnapshotsRestore: t.procedure
    .input(
      v.object({
        diskId: v.string(),
        snapshotKey: v.string(),
        instanceId: v.optional(InstanceIdSchema),
      }),
    )
    .output(Paths1disksPostResponses201ContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
