import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BasePathMappingSchema,
  BasePathMappingsSchema,
  DomainNameSchema,
  DomainNamesSchema,
  ListOfEndpointTypeSchema,
  ListOfStringSchema,
  PatchOperationSchema,
  StringSchema,
} from '../components'

export const getDomainnamesDomainNameBasepathmappings = os
  .route({
    method: 'GET',
    path: '/domainnames/{domain_name}/basepathmappings',
    description: 'Represents a collection of BasePathMapping resources.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      domain_name: z.string(),
      position: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(BasePathMappingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainnamesDomainNameBasepathmappings = os
  .route({
    method: 'POST',
    path: '/domainnames/{domain_name}/basepathmappings',
    description: 'Creates a new BasePathMapping resource.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      domain_name: z.string(),
      basePath: z
        .string()
        .meta({
          description:
            "The base path name that callers of the API must provide as part of the URL after the domain name. This value must be unique for all of the mappings across a single API. Specify '(none)' if you do not want callers to specify a base path name after the domain name.",
        })
        .exactOptional(),
      restApiId: z
        .string()
        .meta({ description: 'The string identifier of the associated RestApi.' }),
      stage: z
        .string()
        .meta({
          description:
            "The name of the API's stage that you want to use for this mapping. Specify '(none)' if you want callers to explicitly specify the stage name after any base path name.",
        })
        .exactOptional(),
    }),
  )
  .output(BasePathMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainnames = os
  .route({
    method: 'GET',
    path: '/domainnames',
    description: 'Represents a collection of DomainName resources.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      position: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(DomainNamesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainnames = os
  .route({
    method: 'POST',
    path: '/domainnames',
    description: 'Creates a new domain name.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      domainName: z.string().meta({ description: 'The name of the DomainName resource.' }),
      certificateName: z
        .string()
        .meta({
          description:
            'The user-friendly name of the certificate that will be used by edge-optimized endpoint for this domain name.',
        })
        .exactOptional(),
      certificateBody: z
        .string()
        .meta({
          description:
            '[Deprecated] The body of the server certificate that will be used by edge-optimized endpoint for this domain name provided by your certificate authority.',
        })
        .exactOptional(),
      certificatePrivateKey: z
        .string()
        .meta({
          description:
            "[Deprecated] Your edge-optimized endpoint's domain name certificate's private key.",
        })
        .exactOptional(),
      certificateChain: z
        .string()
        .meta({
          description:
            '[Deprecated] The intermediate certificates and optionally the root certificate, one after the other without any blank lines, used by an edge-optimized endpoint for this domain name. If you include the root certificate, your certificate chain must start with intermediate certificates and end with the root certificate. Use the intermediate certificates that were provided by your certificate authority. Do not include any intermediaries that are not in the chain of trust path.',
        })
        .exactOptional(),
      certificateArn: z
        .string()
        .meta({
          description:
            'The reference to an AWS-managed certificate that will be used by edge-optimized endpoint for this domain name. AWS Certificate Manager is the only supported source.',
        })
        .exactOptional(),
      regionalCertificateName: z
        .string()
        .meta({
          description:
            'The user-friendly name of the certificate that will be used by regional endpoint for this domain name.',
        })
        .exactOptional(),
      regionalCertificateArn: z
        .string()
        .meta({
          description:
            'The reference to an AWS-managed certificate that will be used by regional endpoint for this domain name. AWS Certificate Manager is the only supported source.',
        })
        .exactOptional(),
      endpointConfiguration: z
        .object({
          types: z
            .intersection(
              ListOfEndpointTypeSchema,
              z
                .any()
                .meta({
                  description:
                    'A list of endpoint types of an API (RestApi) or its custom domain name (DomainName). For an edge-optimized API and its custom domain name, the endpoint type is <code>"EDGE"</code>. For a regional API and its custom domain name, the endpoint type is <code>REGIONAL</code>. For a private API, the endpoint type is <code>PRIVATE</code>.',
                }),
            )
            .exactOptional(),
          vpcEndpointIds: z
            .intersection(
              ListOfStringSchema,
              z
                .any()
                .meta({
                  description:
                    'A list of VpcEndpointIds of an API (RestApi) against which to create Route53 ALIASes. It is only supported for <code>PRIVATE</code> endpoint type.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The endpoint configuration to indicate the types of endpoints an API (RestApi) or its custom domain name (DomainName) has. ',
        })
        .exactOptional(),
      tags: z
        .record(z.string(), StringSchema)
        .meta({
          description:
            'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        })
        .exactOptional(),
      securityPolicy: z
        .enum(['TLS_1_0', 'TLS_1_2'])
        .meta({
          description:
            'The Transport Layer Security (TLS) version + cipher suite for this DomainName. The valid values are <code>TLS_1_0</code> and <code>TLS_1_2</code>.',
        })
        .exactOptional(),
      mutualTlsAuthentication: z
        .object({
          truststoreUri: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example <code>s3://bucket-name/key-name</code>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
                }),
            )
            .exactOptional(),
          truststoreVersion: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The mutual TLS authentication configuration for a custom domain name. If specified, API Gateway performs two-way authentication between the client and the server. Clients must present a trusted certificate to access your API.',
        })
        .exactOptional(),
      ownershipVerificationCertificateArn: z
        .string()
        .meta({
          description:
            'The ARN of the public certificate issued by ACM to validate ownership of your custom domain. Only required when configuring mutual TLS and using an ACM imported or private CA certificate ARN as the regionalCertificateArn.',
        })
        .exactOptional(),
    }),
  )
  .output(DomainNameSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainnamesDomainNameBasepathmappingsBasePath = os
  .route({
    method: 'GET',
    path: '/domainnames/{domain_name}/basepathmappings/{base_path}',
    description: 'Describe a BasePathMapping resource.',
    successDescription: 'Success',
  })
  .input(z.object({ domain_name: z.string(), base_path: z.string() }))
  .output(BasePathMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDomainnamesDomainNameBasepathmappingsBasePath = os
  .route({
    method: 'DELETE',
    path: '/domainnames/{domain_name}/basepathmappings/{base_path}',
    description: 'Deletes the BasePathMapping resource.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(z.object({ domain_name: z.string(), base_path: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDomainnamesDomainNameBasepathmappingsBasePath = os
  .route({
    method: 'PATCH',
    path: '/domainnames/{domain_name}/basepathmappings/{base_path}',
    description: 'Changes information about the BasePathMapping resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      domain_name: z.string(),
      base_path: z.string(),
      patchOperations: z
        .array(PatchOperationSchema)
        .meta({
          description:
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        })
        .exactOptional(),
    }),
  )
  .output(BasePathMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainnamesDomainName = os
  .route({
    method: 'GET',
    path: '/domainnames/{domain_name}',
    description:
      'Represents a domain name that is contained in a simpler, more intuitive URL that can be called.',
    successDescription: 'Success',
  })
  .input(z.object({ domain_name: z.string() }))
  .output(DomainNameSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDomainnamesDomainName = os
  .route({
    method: 'DELETE',
    path: '/domainnames/{domain_name}',
    description: 'Deletes the DomainName resource.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(z.object({ domain_name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDomainnamesDomainName = os
  .route({
    method: 'PATCH',
    path: '/domainnames/{domain_name}',
    description: 'Changes information about the DomainName resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      domain_name: z.string(),
      patchOperations: z
        .array(PatchOperationSchema)
        .meta({
          description:
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        })
        .exactOptional(),
    }),
  )
  .output(DomainNameSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
