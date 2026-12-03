import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

export const getActionCreateCustomDBEngineVersion = os
  .route({
    method: 'GET',
    path: '/#Action=CreateCustomDBEngineVersion',
    description: 'Creates a custom DB engine version (CEV).',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Engine: v.pipe(
        v.string(),
        v.regex(/^[A-Za-z0-9-]{1,35}$/),
        v.minCodePoints(1),
        v.maxCodePoints(35),
      ),
      EngineVersion: v.pipe(
        v.string(),
        v.regex(/^[a-z0-9_.-]{1,60}$/),
        v.minCodePoints(1),
        v.maxCodePoints(60),
      ),
      DatabaseInstallationFilesS3BucketName: v.optional(
        v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(3), v.maxCodePoints(63)),
      ),
      DatabaseInstallationFilesS3Prefix: v.optional(
        v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(255)),
      ),
      ImageId: v.optional(
        v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(255)),
      ),
      KMSKeyId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_:\-\/]+/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
      ),
      Description: v.optional(
        v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
      ),
      Manifest: v.optional(
        v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(51000)),
      ),
      Tags: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
          v.description(
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          ),
        ),
      ),
      Action: v.literal('CreateCustomDBEngineVersion'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateCustomDBEngineVersion = os
  .route({
    method: 'POST',
    path: '/#Action=CreateCustomDBEngineVersion',
    description: 'Creates a custom DB engine version (CEV).',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('CreateCustomDBEngineVersion'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
