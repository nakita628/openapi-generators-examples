import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SSHKeyListSchema, SSHKeySchema } from '../components'

const t = initTRPC.create()

export const sshKeysRouter = t.router({
  getSshKeys: t.procedure
    .input(v.partial(v.object({ search: v.string(), include: v.array(v.string()) })))
    .output(SSHKeyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSshKeys: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.array(v.string()),
          instances_ids: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'List of instance UUIDs to associate SSH key with, when empty array is sent all instances belonging\n      to entity will be included',
            ),
          ),
          key: v.string(),
          label: v.string(),
          tags: v.array(v.string()),
        }),
      ),
    )
    .output(SSHKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSshKeysId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        include: v.optional(v.array(v.string())),
      }),
    )
    .output(SSHKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSshKeysId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        include: v.optional(v.array(v.string())),
        key: v.optional(v.string()),
        label: v.optional(v.string()),
        tags: v.optional(v.array(v.string())),
      }),
    )
    .output(SSHKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSshKeysId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
