import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  DeleteObjectResponseSchema,
  GetObjectResponseSchema,
  ListItemsResponseSchema,
  PutObjectResponseSchema,
} from './components'

export const contract = {
  getPath: oc
    .route({
      method: 'GET',
      path: '/{Path}',
      description:
        'Downloads the object at the specified path. If the object’s upload availability is set to <code>streaming</code>, AWS Elemental MediaStore downloads the object even if it’s still uploading the object.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Path: z
          .string()
          .regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
          .min(1)
          .max(900),
      }),
    )
    .output(GetObjectResponseSchema),
  putPath: oc
    .route({
      method: 'PUT',
      path: '/{Path}',
      description:
        'Uploads an object to the specified path. Object sizes are limited to 25 MB for standard upload availability and 10 MB for streaming upload availability.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Path: z
          .string()
          .regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
          .min(1)
          .max(900),
        Body: z.string().meta({ description: 'The bytes to be stored. ' }),
      }),
    )
    .output(PutObjectResponseSchema),
  deletePath: oc
    .route({
      method: 'DELETE',
      path: '/{Path}',
      description: 'Deletes an object at the specified path.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Path: z
          .string()
          .regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
          .min(1)
          .max(900),
      }),
    )
    .output(DeleteObjectResponseSchema),
  get: oc
    .route({
      method: 'GET',
      path: '/',
      description:
        'Provides a list of metadata entries about folders and objects in the specified folder.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Path: z
          .string()
          .regex(/\/?(?:[A-Za-z0-9_\.\-\~]+\/){0,10}(?:[A-Za-z0-9_\.\-\~]+)?\/?/)
          .min(0)
          .max(900)
          .exactOptional(),
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListItemsResponseSchema),
}
