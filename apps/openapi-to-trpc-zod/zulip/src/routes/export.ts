import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EmailAddressVisibilitySchema,
  JsonSuccessBaseSchema,
  JsonSuccessSchema,
  RealmExportSchema,
} from '../components'

const t = initTRPC.create()

export const exportRouter = t.router({
  deleteExportRealmExportId: t.procedure
    .input(z.object({ export_id: z.int() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportRealm: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            exports: z
              .array(RealmExportSchema)
              .meta({
                description:
                  'An array of dictionaries where each dictionary contains\ndetails about a data export of the organization.\n',
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                exports: [
                  {
                    acting_user_id: 11,
                    deleted_timestamp: null,
                    export_type: 'public',
                    export_time: 1722243168.134179,
                    export_url:
                      'http://example.zulipchat.com/user_avatars/exports/2/FprbwiF0c_sCN0O-rf-ryFtc/zulip-export-example-2024-07-29-10-12-48-p6yuxc45.tar.gz',
                    id: 323,
                    failed_timestamp: null,
                    pending: false,
                    export_from_prior_server: false,
                  },
                ],
                msg: '',
                result: 'success',
              },
            ],
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportRealm: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            id: z
              .int()
              .meta({
                description:
                  'The ID of the data export created.\n\n**Changes**: New in Zulip 7.0 (feature level 182).\n',
              })
              .exactOptional(),
          })
          .meta({ examples: [{ id: 1, result: 'success', msg: '' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportRealmConsents: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            export_consents: z
              .array(
                z.strictObject({
                  user_id: z.int().meta({ description: 'The user ID.\n' }).exactOptional(),
                  consented: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the user has consented for their private data export.\n',
                    })
                    .exactOptional(),
                  email_address_visibility: EmailAddressVisibilitySchema.exactOptional(),
                }),
              )
              .meta({
                description:
                  'An array of objects where each object contains a user ID, whether the\nuser has consented for their private data to be exported, and their\nemail visibility policy.\n',
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                export_consents: [
                  { user_id: 11, consented: true, email_address_visibility: 1 },
                  { user_id: 6, consented: false, email_address_visibility: 2 },
                ],
                msg: '',
                result: 'success',
              },
            ],
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
