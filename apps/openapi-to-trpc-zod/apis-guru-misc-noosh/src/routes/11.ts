import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(FileTagResponseVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get11WorkgroupsWorkgroupIdProjectsProjectIdFiles: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(FileResponseVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post11WorkgroupsWorkgroupIdProjectsProjectIdFiles: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(FileResponseVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileId: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), file_id: z.string() }))
    .output(FileResponseVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), spec_id: z.string() }))
    .output(V1x1SpecExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId: t.procedure
    .input(
      z.object({
        workgroup_id: z.string(),
        project_id: z.string(),
        spec_id: z.string(),
        first_level_custom_fields: V1x1ProperyPOSchema.exactOptional(),
        header_custom_fields: V1x1ProperyPOSchema.exactOptional(),
        product_type_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        quantity_1: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        quantity_2: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        quantity_3: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        quantity_4: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        quantity_5: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        second_level_custom_fields: z
          .array(V1x1ProperyPOSchema)
          .meta({ description: '' })
          .exactOptional(),
        sku: z
          .string()
          .meta({ description: '', examples: ['sample sku'] })
          .exactOptional(),
        spec_name: z
          .string()
          .meta({ description: '', examples: ['sample spec_name'] })
          .exactOptional(),
        spec_type_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        versions: z.array(SpecVersionPersistVOSchema).meta({ description: '' }).exactOptional(),
      }),
    )
    .output(SpecHTTPStatusVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post11WorkgroupsWorkgroupIdProjectsProjectIdTeammembers: t.procedure
    .input(
      z.object({
        workgroup_id: z.string(),
        project_id: z.string(),
        role_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        team_template_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
      }),
    )
    .output(V1x1InvitedTeamMemberResultsVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFields: t.procedure
    .input(z.object({ workgroup_id: z.string(), spec_type_id: z.string() }))
    .output(SpecTypeFieldsListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
