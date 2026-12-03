import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FileResponseVOSchema,
  FileTagResponseVOSchema,
  SpecHTTPStatusVOSchema,
  SpecTypeFieldsListVOSchema,
  SpecVersionPersistVOSchema,
  V1x1InvitedTeamMemberResultsVOSchema,
  V1x1ProperyPOSchema,
  V1x1SpecExpandVOSchema,
} from '../components'

const t = initTRPC.create()

export const _11Router = t.router({
  get11WorkgroupsWorkgroupIdProjectsProjectIdFileTags: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
    .output(FileTagResponseVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get11WorkgroupsWorkgroupIdProjectsProjectIdFiles: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
    .output(FileResponseVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post11WorkgroupsWorkgroupIdProjectsProjectIdFiles: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
    .output(FileResponseVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileId: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), file_id: v.string() }))
    .output(FileResponseVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), spec_id: v.string() }))
    .output(V1x1SpecExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId: t.procedure
    .input(
      v.object({
        workgroup_id: v.string(),
        project_id: v.string(),
        spec_id: v.string(),
        first_level_custom_fields: v.optional(V1x1ProperyPOSchema),
        header_custom_fields: v.optional(V1x1ProperyPOSchema),
        product_type_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        quantity_1: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        quantity_2: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        quantity_3: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        quantity_4: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        quantity_5: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        second_level_custom_fields: v.optional(
          v.pipe(v.array(V1x1ProperyPOSchema), v.description('')),
        ),
        sku: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample sku'] })),
        ),
        spec_name: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample spec_name'] })),
        ),
        spec_type_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        versions: v.optional(v.pipe(v.array(SpecVersionPersistVOSchema), v.description(''))),
      }),
    )
    .output(SpecHTTPStatusVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post11WorkgroupsWorkgroupIdProjectsProjectIdTeammembers: t.procedure
    .input(
      v.object({
        workgroup_id: v.string(),
        project_id: v.string(),
        role_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        team_template_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
      }),
    )
    .output(V1x1InvitedTeamMemberResultsVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFields: t.procedure
    .input(v.object({ workgroup_id: v.string(), spec_type_id: v.string() }))
    .output(SpecTypeFieldsListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
