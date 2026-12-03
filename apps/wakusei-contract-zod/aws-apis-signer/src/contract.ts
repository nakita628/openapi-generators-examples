import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AddProfilePermissionResponseSchema,
  CertificateArnSchema,
  DescribeSigningJobResponseSchema,
  GetSigningPlatformResponseSchema,
  GetSigningProfileResponseSchema,
  ImageFormatSchema,
  IntegerSchema,
  ListProfilePermissionsResponseSchema,
  ListSigningJobsResponseSchema,
  ListSigningPlatformsResponseSchema,
  ListSigningProfilesResponseSchema,
  ListTagsForResourceResponseSchema,
  PutSigningProfileResponseSchema,
  RemoveProfilePermissionResponseSchema,
  S3DestinationSchema,
  S3SourceSchema,
  SigningConfigurationOverridesSchema,
  SigningParameterValueSchema,
  SigningProfileStatusSchema,
  StartSigningJobResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UntagResourceResponseSchema,
  ValidityTypeSchema,
} from './components'

export const contract = {
  getSigningProfilesProfileNamePermissions: oc
    .route({
      method: 'GET',
      path: '/signing-profiles/{profileName}/permissions',
      description: 'Lists the cross-account permissions associated with a signing profile.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListProfilePermissionsResponseSchema),
  postSigningProfilesProfileNamePermissions: oc
    .route({
      method: 'POST',
      path: '/signing-profiles/{profileName}/permissions',
      description: 'Adds cross-account permissions to a signing profile.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64),
        profileVersion: z
          .string()
          .regex(/^[a-zA-Z0-9]{10}$/)
          .length(10)
          .meta({ description: 'The version of the signing profile.' })
          .exactOptional(),
        action: z
          .string()
          .meta({
            description: 'The AWS Signer action permitted as part of cross-account permissions.',
          }),
        principal: z
          .string()
          .meta({
            description:
              'The AWS principal receiving cross-account permissions. This may be an IAM role or another AWS account ID.',
          }),
        revisionId: z
          .string()
          .meta({ description: 'A unique identifier for the current profile revision.' })
          .exactOptional(),
        statementId: z
          .string()
          .meta({ description: 'A unique identifier for the cross-account permission statement.' }),
      }),
    )
    .output(AddProfilePermissionResponseSchema),
  getSigningProfilesProfileName: oc
    .route({
      method: 'GET',
      path: '/signing-profiles/{profileName}',
      description: 'Returns information on a specific signing profile.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64),
        profileOwner: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12)
          .exactOptional(),
      }),
    )
    .output(GetSigningProfileResponseSchema),
  putSigningProfilesProfileName: oc
    .route({
      method: 'PUT',
      path: '/signing-profiles/{profileName}',
      description:
        'Creates a signing profile. A signing profile is a code signing template that can be used to carry out a pre-defined signing job. For more information, see <a href="http://docs.aws.amazon.com/signer/latest/developerguide/gs-profile.html">http://docs.aws.amazon.com/signer/latest/developerguide/gs-profile.html</a> ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64),
        signingMaterial: z
          .object({
            certificateArn: z
              .intersection(
                CertificateArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of the certificates that is used to sign your code.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The ACM certificate that is used to sign your code.' })
          .exactOptional(),
        signatureValidityPeriod: z
          .object({
            value: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description: 'The numerical value of the time unit for signature validity.',
                  }),
              )
              .exactOptional(),
            type: z
              .intersection(
                ValidityTypeSchema,
                z.any().meta({ description: 'The time unit for signature validity.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The validity period for a signing job.' })
          .exactOptional(),
        platformId: z
          .string()
          .meta({ description: 'The ID of the signing platform to be created.' }),
        overrides: z
          .object({
            signingConfiguration: z
              .intersection(
                SigningConfigurationOverridesSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A signing configuration that overrides the default encryption or hash algorithm of a signing job.',
                  }),
              )
              .exactOptional(),
            signingImageFormat: z
              .intersection(
                ImageFormatSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A signed image is a JSON object. When overriding the default signing platform configuration, a customer can select either of two signing formats, <code>JSONEmbedded</code> or <code>JSONDetached</code>. (A third format value, <code>JSON</code>, is reserved for future use.) With <code>JSONEmbedded</code>, the signing image has the payload embedded in it. With <code>JSONDetached</code>, the payload is not be embedded in the signing image.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Any overrides that are applied to the signing configuration of a code signing platform.',
          })
          .exactOptional(),
        signingParameters: z
          .record(z.string(), SigningParameterValueSchema)
          .meta({
            description:
              'Map of key-value pairs for signing. These can include any information that you want to use during signing.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description: 'Tags to be associated with the signing profile that is being created.',
          })
          .exactOptional(),
      }),
    )
    .output(PutSigningProfileResponseSchema),
  deleteSigningProfilesProfileName: oc
    .route({
      method: 'DELETE',
      path: '/signing-profiles/{profileName}',
      description:
        'Changes the state of an <code>ACTIVE</code> signing profile to <code>CANCELED</code>. A canceled profile is still viewable with the <code>ListSigningProfiles</code> operation, but it cannot perform new signing jobs, and is deleted two years after cancelation.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64),
      }),
    ),
  getSigningJobsJobId: oc
    .route({
      method: 'GET',
      path: '/signing-jobs/{jobId}',
      description:
        'Returns information about a specific code signing job. You specify the job by using the <code>jobId</code> value that is returned by the <a>StartSigningJob</a> operation. ',
      successDescription: 'Success',
    })
    .input(z.object({ jobId: z.string() }))
    .output(DescribeSigningJobResponseSchema),
  getSigningPlatformsPlatformId: oc
    .route({
      method: 'GET',
      path: '/signing-platforms/{platformId}',
      description: 'Returns information on a specific signing platform.',
      successDescription: 'Success',
    })
    .input(z.object({ platformId: z.string() }))
    .output(GetSigningPlatformResponseSchema),
  getSigningJobs: oc
    .route({
      method: 'GET',
      path: '/signing-jobs',
      description:
        'Lists all your signing jobs. You can use the <code>maxResults</code> parameter to limit the number of signing jobs that are returned in the response. If additional jobs remain to be listed, code signing returns a <code>nextToken</code> value. Use this value in subsequent calls to <code>ListSigningJobs</code> to fetch the remaining values. You can continue calling <code>ListSigningJobs</code> with your <code>maxResults</code> parameter and with new values that code signing returns in the <code>nextToken</code> parameter until all of your signing jobs have been returned. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        status: z.enum(['InProgress', 'Failed', 'Succeeded']).exactOptional(),
        platformId: z.string().exactOptional(),
        requestedBy: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(25),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        isRevoked: z.stringbool().exactOptional(),
        signatureExpiresBefore: z.iso.datetime({ offset: true }).exactOptional(),
        signatureExpiresAfter: z.iso.datetime({ offset: true }).exactOptional(),
        jobInvoker: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12)
          .exactOptional(),
      }),
    )
    .output(ListSigningJobsResponseSchema),
  postSigningJobs: oc
    .route({
      method: 'POST',
      path: '/signing-jobs',
      description:
        '<p>Initiates a signing job to be performed on the code provided. Signing jobs are viewable by the <code>ListSigningJobs</code> operation for two years after they are performed. Note the following requirements: </p> <ul> <li> <p> You must create an Amazon S3 source bucket. For more information, see <a href="http://docs.aws.amazon.com/AmazonS3/latest/gsg/CreatingABucket.html">Create a Bucket</a> in the <i>Amazon S3 Getting Started Guide</i>. </p> </li> <li> <p>Your S3 source bucket must be version enabled.</p> </li> <li> <p>You must create an S3 destination bucket. Code signing uses your S3 destination bucket to write your signed code.</p> </li> <li> <p>You specify the name of the source and destination buckets when calling the <code>StartSigningJob</code> operation.</p> </li> <li> <p>You must also specify a request token that identifies your request to code signing.</p> </li> </ul> <p>You can call the <a>DescribeSigningJob</a> and the <a>ListSigningJobs</a> actions after you call <code>StartSigningJob</code>.</p> <p>For a Java example that shows how to use this action, see <a href="http://docs.aws.amazon.com/acm/latest/userguide/">http://docs.aws.amazon.com/acm/latest/userguide/</a> </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        source: z
          .object({
            s3: z
              .intersection(
                S3SourceSchema,
                z.any().meta({ description: 'The <code>S3Source</code> object.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An <code>S3Source</code> object that contains information about the S3 bucket where you saved your unsigned code.',
          }),
        destination: z
          .object({
            s3: z
              .intersection(
                S3DestinationSchema,
                z.any().meta({ description: 'The <code>S3Destination</code> object.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Points to an <code>S3Destination</code> object that contains information about your S3 bucket.',
          }),
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64)
          .meta({ description: 'The name of the signing profile.' }),
        clientRequestToken: z
          .string()
          .meta({
            description:
              'String that identifies the signing request. All calls after the first that use this token return the same response as the first call.',
          }),
        profileOwner: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12)
          .meta({ description: 'The AWS account ID of the signing profile owner.' })
          .exactOptional(),
      }),
    )
    .output(StartSigningJobResponseSchema),
  getSigningPlatforms: oc
    .route({
      method: 'GET',
      path: '/signing-platforms',
      description:
        'Lists all signing platforms available in code signing that match the request parameters. If additional jobs remain to be listed, code signing returns a <code>nextToken</code> value. Use this value in subsequent calls to <code>ListSigningJobs</code> to fetch the remaining values. You can continue calling <code>ListSigningJobs</code> with your <code>maxResults</code> parameter and with new values that code signing returns in the <code>nextToken</code> parameter until all of your signing jobs have been returned.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        category: z.string().exactOptional(),
        partner: z.string().exactOptional(),
        target: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(25),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListSigningPlatformsResponseSchema),
  getSigningProfiles: oc
    .route({
      method: 'GET',
      path: '/signing-profiles',
      description:
        'Lists all available signing profiles in your AWS account. Returns only profiles with an <code>ACTIVE</code> status unless the <code>includeCanceled</code> request field is set to <code>true</code>. If additional jobs remain to be listed, code signing returns a <code>nextToken</code> value. Use this value in subsequent calls to <code>ListSigningJobs</code> to fetch the remaining values. You can continue calling <code>ListSigningJobs</code> with your <code>maxResults</code> parameter and with new values that code signing returns in the <code>nextToken</code> parameter until all of your signing jobs have been returned.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        includeCanceled: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(25),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        platformId: z.string().exactOptional(),
        statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SigningProfileStatusSchema),
          )
          .exactOptional(),
      }),
    )
    .output(ListSigningProfilesResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'Returns a list of the tags associated with a signing profile resource.',
      successDescription: 'Success',
    })
    .input(z.object({ resourceArn: z.string() }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description:
        'Adds one or more tags to a signing profile. Tags are labels that you can use to identify and organize your AWS resources. Each tag consists of a key and an optional value. To specify the signing profile, use its Amazon Resource Name (ARN). To specify the tag, use a key-value pair.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'One or more tags to be associated with the signing profile.' }),
      }),
    )
    .output(TagResourceResponseSchema),
  deleteSigningProfilesProfileNamePermissionsStatementIdRevisionId: oc
    .route({
      method: 'DELETE',
      path: '/signing-profiles/{profileName}/permissions/{statementId}#revisionId',
      description: 'Removes cross-account permissions from a signing profile.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64),
        statementId: z.string(),
        revisionId: z.string(),
      }),
    )
    .output(RemoveProfilePermissionResponseSchema),
  putSigningJobsJobIdRevoke: oc
    .route({
      method: 'PUT',
      path: '/signing-jobs/{jobId}/revoke',
      description:
        'Changes the state of a signing job to REVOKED. This indicates that the signature is no longer valid.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        jobId: z.string(),
        jobOwner: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12)
          .meta({ description: 'AWS account ID of the job owner.' })
          .exactOptional(),
        reason: z
          .string()
          .min(1)
          .max(500)
          .meta({ description: 'The reason for revoking the signing job.' }),
      }),
    ),
  putSigningProfilesProfileNameRevoke: oc
    .route({
      method: 'PUT',
      path: '/signing-profiles/{profileName}/revoke',
      description:
        'Changes the state of a signing profile to REVOKED. This indicates that signatures generated using the signing profile after an effective start date are no longer valid.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64),
        profileVersion: z
          .string()
          .regex(/^[a-zA-Z0-9]{10}$/)
          .length(10)
          .meta({ description: 'The version of the signing profile to be revoked.' }),
        reason: z
          .string()
          .min(1)
          .max(500)
          .meta({ description: 'The reason for revoking a signing profile.' }),
        effectiveTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'A timestamp for when revocation of a Signing Profile should become effective. Signatures generated using the signing profile after this timestamp are not trusted.',
          }),
      }),
    ),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description:
        'Removes one or more tags from a signing profile. To remove the tags, specify a list of tag keys.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string(),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagKeySchema).min(1).max(200),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
