import { os } from '@orpc/server'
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

export const get11WorkgroupsWorkgroupIdProjectsProjectIdFileTags = os
  .route({
    method: 'GET',
    path: '/1.1/workgroups/{workgroup_id}/projects/{project_id}/fileTags',
    tags: ['File'],
    summary: 'List Tags from Workgroup and Project.',
    description: 'List Tags from Workgroup and Project.',
    successDescription: 'Successful retrieval',
  })
  .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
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
  .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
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
  .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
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
  .input(v.object({ workgroup_id: v.string(), project_id: v.string(), file_id: v.string() }))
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
  .input(v.object({ workgroup_id: v.string(), project_id: v.string(), spec_id: v.string() }))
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
  .input(v.object({ workgroup_id: v.string(), spec_type_id: v.string() }))
  .output(SpecTypeFieldsListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
