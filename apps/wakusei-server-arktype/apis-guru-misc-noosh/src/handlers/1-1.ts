import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ workgroup_id: type('string'), project_id: type('string') }))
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
  .input(type({ workgroup_id: type('string'), project_id: type('string') }))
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
  .input(type({ workgroup_id: type('string'), project_id: type('string') }))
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
  .input(
    type({ workgroup_id: type('string'), project_id: type('string'), file_id: type('string') }),
  )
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
  .input(
    type({ workgroup_id: type('string'), project_id: type('string'), spec_id: type('string') }),
  )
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
    type({
      workgroup_id: type('string'),
      project_id: type('string'),
      spec_id: type('string'),
      'first_level_custom_fields?': V1x1ProperyPOSchema,
      'header_custom_fields?': V1x1ProperyPOSchema,
      'product_type_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(''),
      'quantity_1?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(''),
      'quantity_2?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(''),
      'quantity_3?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(''),
      'quantity_4?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(''),
      'quantity_5?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(''),
      'second_level_custom_fields?': type(V1x1ProperyPOSchema).array().describe(''),
      'sku?': type('string').describe(''),
      'spec_name?': type('string').describe(''),
      'spec_type_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(''),
      'versions?': type(SpecVersionPersistVOSchema).array().describe(''),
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
    type({
      workgroup_id: type('string'),
      project_id: type('string'),
      'role_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(''),
      'team_template_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(''),
      'user_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(''),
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
  .input(type({ workgroup_id: type('string'), spec_type_id: type('string') }))
  .output(SpecTypeFieldsListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
