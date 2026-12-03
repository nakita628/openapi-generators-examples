import { os } from '@orpc/server'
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

export const get11WorkgroupsWorkgroupIdProjectsProjectIdFileTags = os
  .route({
    method: 'GET',
    path: '/1.1/workgroups/{workgroup_id}/projects/{project_id}/fileTags',
    tags: ['File'],
    summary: 'List Tags from Workgroup and Project.',
    description: 'List Tags from Workgroup and Project.',
    successDescription: 'Successful retrieval',
  })
  .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
  .output(FileTagResponseVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get11WorkgroupsWorkgroupIdProjectsProjectIdFiles = os
  .route({
    method: 'GET',
    path: '/1.1/workgroups/{workgroup_id}/projects/{project_id}/files',
    tags: ['File'],
    summary: 'List Files from Project.  Works for Regular and Remote Files',
    description: 'List Files from Project.  Works for Regular and Remote Files',
    successDescription: 'Successful retrieval',
  })
  .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
  .output(FileResponseVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post11WorkgroupsWorkgroupIdProjectsProjectIdFiles = os
  .route({
    method: 'POST',
    path: '/1.1/workgroups/{workgroup_id}/projects/{project_id}/files',
    tags: ['File'],
    summary: 'Upload File to Project.  A multipart/form-data request with a name "file"',
    description: 'Upload File to Project.  A multipart/form-data request with a name "file"',
    successDescription: 'Successful retrieval',
  })
  .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
  .output(FileResponseVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileId = os
  .route({
    method: 'GET',
    path: '/1.1/workgroups/{workgroup_id}/projects/{project_id}/files/{file_id}',
    tags: ['File'],
    summary: 'Get File from Project.  Works for Regular and Remote Files',
    description: 'Get File from Project.  Works for Regular and Remote Files',
    successDescription: 'Successful retrieval',
  })
  .input(z.object({ workgroup_id: z.string(), project_id: z.string(), file_id: z.string() }))
  .output(FileResponseVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId = os
  .route({
    method: 'GET',
    path: '/1.1/workgroups/{workgroup_id}/projects/{project_id}/specs/{spec_id}',
    tags: ['Spec'],
    summary: 'List a specific spec of project Level',
    description: 'List a specific spec of project Level',
    successDescription: 'Successful retrieval',
  })
  .input(z.object({ workgroup_id: z.string(), project_id: z.string(), spec_id: z.string() }))
  .output(V1x1SpecExpandVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const put11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId = os
  .route({
    method: 'PUT',
    path: '/1.1/workgroups/{workgroup_id}/projects/{project_id}/specs/{spec_id}',
    tags: ['Spec'],
    summary: 'Update a specific Spec',
    description: 'Update a specific Spec',
    successDescription: 'Successful updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post11WorkgroupsWorkgroupIdProjectsProjectIdTeammembers = os
  .route({
    method: 'POST',
    path: '/1.1/workgroups/{workgroup_id}/projects/{project_id}/teammembers',
    tags: ['Team Member'],
    summary: 'Invite a team member or all the members of team template for the specific project.',
    description:
      'Invite a team member or all the members of team template for the specific project.',
    successDescription: 'Successful retrieval',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFields = os
  .route({
    method: 'GET',
    path: '/1.1/workgroups/{workgroup_id}/specTypes/{spec_type_id}/specTypeFields',
    tags: ['Spec'],
    summary: 'Get Spec Type Fields',
    description: 'Get Spec Type Fields',
    successDescription: 'Successful retrieval',
  })
  .input(z.object({ workgroup_id: z.string(), spec_type_id: z.string() }))
  .output(SpecTypeFieldsListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
