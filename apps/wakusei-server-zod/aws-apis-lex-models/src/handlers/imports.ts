import { os } from '@orpc/server'
import * as z from 'zod'
import { GetImportResponseSchema, StartImportResponseSchema, TagSchema } from '../components'

export const getImportsImportId = os
  .route({
    method: 'GET',
    path: '/imports/{importId}',
    description:
      'Gets information about an import job started with the <code>StartImport</code> operation.',
    successDescription: 'Success',
  })
  .input(z.object({ importId: z.string() }))
  .output(GetImportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postImports = os
  .route({
    method: 'POST',
    path: '/imports/',
    description: 'Starts a job to import a resource to Amazon Lex.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      payload: z
        .string()
        .meta({
          description:
            'A zip archive in binary format. The archive should contain one file, a JSON file containing the resource to import. The resource should match the type specified in the <code>resourceType</code> field.',
        }),
      resourceType: z
        .enum(['BOT', 'INTENT', 'SLOT_TYPE'])
        .meta({
          description:
            '<p>Specifies the type of resource to export. Each resource also exports any resources that it depends on. </p> <ul> <li> <p>A bot exports dependent intents.</p> </li> <li> <p>An intent exports dependent slot types.</p> </li> </ul>',
        }),
      mergeStrategy: z
        .enum(['OVERWRITE_LATEST', 'FAIL_ON_CONFLICT'])
        .meta({
          description:
            '<p>Specifies the action that the <code>StartImport</code> operation should take when there is an existing resource with the same name.</p> <ul> <li> <p>FAIL_ON_CONFLICT - The import operation is stopped on the first conflict between a resource in the import file and an existing resource. The name of the resource causing the conflict is in the <code>failureReason</code> field of the response to the <code>GetImport</code> operation.</p> <p>OVERWRITE_LATEST - The import operation proceeds even if there is a conflict with an existing resource. The $LASTEST version of the existing resource is overwritten with the data from the import file.</p> </li> </ul>',
        }),
      tags: z
        .array(TagSchema)
        .min(0)
        .max(200)
        .meta({
          description:
            "A list of tags to add to the imported bot. You can only add tags when you import a bot, you can't add tags to an intent or slot type.",
        })
        .exactOptional(),
    }),
  )
  .output(StartImportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
