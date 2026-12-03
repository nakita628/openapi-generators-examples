import { os } from '@orpc/server'
import * as z from 'zod'
import { MetadataCascadePoliciesSchema, MetadataCascadePolicySchema } from '../components'

export const getMetadataCascadePolicies = os
  .route({
    method: 'GET',
    path: '/metadata_cascade_policies',
    tags: ['Metadata cascade policies'],
    summary: 'List metadata cascade policies',
    description:
      'Retrieves a list of all the metadata cascade policies\nthat are applied to a given folder. This can not be used on the root\nfolder with ID `0`.',
    successDescription: 'Returns a list of metadata cascade policies.',
  })
  .input(
    z.object({
      folder_id: z.string(),
      owner_enterprise_id: z.string().exactOptional(),
      marker: z.string().exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    }),
  )
  .output(MetadataCascadePoliciesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMetadataCascadePolicies = os
  .route({
    method: 'POST',
    path: '/metadata_cascade_policies',
    tags: ['Metadata cascade policies'],
    summary: 'Create metadata cascade policy',
    description:
      'Creates a new metadata cascade policy that applies a given\nmetadata template to a given folder and automatically\ncascades it down to any files within that folder.\n\nIn order for the policy to be applied a metadata instance must first\nbe applied to the folder the policy is to be applied to.',
    successStatus: 201,
    successDescription: 'Returns a new of metadata cascade policy.',
  })
  .input(
    z.object({
      folder_id: z
        .string()
        .meta({
          description:
            'The ID of the folder to apply the policy to. This folder will\nneed to already have an instance of the targeted metadata\ntemplate applied to it.',
          examples: ['1234567'],
        }),
      scope: z
        .enum(['global', 'enterprise'])
        .meta({
          description:
            'The scope of the targeted metadata template. This template will\nneed to already have an instance applied to the targeted folder.',
          examples: ['enterprise'],
        }),
      templateKey: z
        .string()
        .meta({
          description:
            "The key of the targeted metadata template. This template will\nneed to already have an instance applied to the targeted folder.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: https://developer.box.com/reference/get-metadata-templates-enterprise\n[file]: https://developer.box.com/reference/get-files-id-metadata\n[folder]: https://developer.box.com/reference/get-folders-id-metadata",
          examples: ['productInfo'],
        }),
    }),
  )
  .output(MetadataCascadePolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetadataCascadePoliciesMetadataCascadePolicyId = os
  .route({
    method: 'GET',
    path: '/metadata_cascade_policies/{metadata_cascade_policy_id}',
    tags: ['Metadata cascade policies'],
    summary: 'Get metadata cascade policy',
    description: 'Retrieve a specific metadata cascade policy assigned to a folder.',
    successDescription: 'Returns a metadata cascade policy.',
  })
  .input(z.object({ metadata_cascade_policy_id: z.string() }))
  .output(MetadataCascadePolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMetadataCascadePoliciesMetadataCascadePolicyId = os
  .route({
    method: 'DELETE',
    path: '/metadata_cascade_policies/{metadata_cascade_policy_id}',
    tags: ['Metadata cascade policies'],
    summary: 'Remove metadata cascade policy',
    description: 'Deletes a metadata cascade policy.',
    successStatus: 204,
    successDescription: 'Returns an empty response when the policy\nis successfully deleted.',
  })
  .input(z.object({ metadata_cascade_policy_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMetadataCascadePoliciesMetadataCascadePolicyIdApply = os
  .route({
    method: 'POST',
    path: '/metadata_cascade_policies/{metadata_cascade_policy_id}/apply',
    tags: ['Metadata cascade policies'],
    summary: 'Force-apply metadata cascade policy to folder',
    description:
      'Force the metadata on a folder with a metadata cascade policy to be applied to\nall of its children. This can be used after creating a new cascade policy to\nenforce the metadata to be cascaded down to all existing files within that\nfolder.',
    successStatus: 202,
    successDescription:
      'Returns an empty response when the API call was successful. The metadata\ncascade operation will be performed asynchronously.\n\nThe API call will return directly, before the cascade operation\nis complete. There is currently no API to check for the status of this\noperation.',
  })
  .input(
    z.object({
      metadata_cascade_policy_id: z.string(),
      conflict_resolution: z
        .enum(['none', 'overwrite'])
        .meta({
          description:
            'Describes the desired behavior when dealing with the conflict\nwhere a metadata template already has an instance applied\nto a child.\n\n* `none` will preserve the existing value on the file\n* `overwrite` will force-apply the templates values over\n  any existing values.',
          examples: ['none'],
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
