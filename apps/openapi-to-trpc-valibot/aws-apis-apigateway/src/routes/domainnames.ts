import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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

const t = initTRPC.create()

export const domainnamesRouter = t.router({
  getDomainnamesDomainNameBasepathmappings: t.procedure
    .input(
      v.object({
        domain_name: v.string(),
        position: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(BasePathMappingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainnamesDomainNameBasepathmappings: t.procedure
    .input(
      v.object({
        domain_name: v.string(),
        basePath: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The base path name that callers of the API must provide as part of the URL after the domain name. This value must be unique for all of the mappings across a single API. Specify '(none)' if you do not want callers to specify a base path name after the domain name.",
            ),
          ),
        ),
        restApiId: v.pipe(
          v.string(),
          v.description('The string identifier of the associated RestApi.'),
        ),
        stage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The name of the API's stage that you want to use for this mapping. Specify '(none)' if you want callers to explicitly specify the stage name after any base path name.",
            ),
          ),
        ),
      }),
    )
    .output(BasePathMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainnames: t.procedure
    .input(v.partial(v.object({ position: v.string(), limit: v.pipe(v.number(), v.integer()) })))
    .output(DomainNamesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainnames: t.procedure
    .input(
      v.object({
        domainName: v.pipe(v.string(), v.description('The name of the DomainName resource.')),
        certificateName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user-friendly name of the certificate that will be used by edge-optimized endpoint for this domain name.',
            ),
          ),
        ),
        certificateBody: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '[Deprecated] The body of the server certificate that will be used by edge-optimized endpoint for this domain name provided by your certificate authority.',
            ),
          ),
        ),
        certificatePrivateKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "[Deprecated] Your edge-optimized endpoint's domain name certificate's private key.",
            ),
          ),
        ),
        certificateChain: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '[Deprecated] The intermediate certificates and optionally the root certificate, one after the other without any blank lines, used by an edge-optimized endpoint for this domain name. If you include the root certificate, your certificate chain must start with intermediate certificates and end with the root certificate. Use the intermediate certificates that were provided by your certificate authority. Do not include any intermediaries that are not in the chain of trust path.',
            ),
          ),
        ),
        certificateArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reference to an AWS-managed certificate that will be used by edge-optimized endpoint for this domain name. AWS Certificate Manager is the only supported source.',
            ),
          ),
        ),
        regionalCertificateName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user-friendly name of the certificate that will be used by regional endpoint for this domain name.',
            ),
          ),
        ),
        regionalCertificateArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reference to an AWS-managed certificate that will be used by regional endpoint for this domain name. AWS Certificate Manager is the only supported source.',
            ),
          ),
        ),
        endpointConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                types: v.intersect([
                  ListOfEndpointTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of endpoint types of an API (RestApi) or its custom domain name (DomainName). For an edge-optimized API and its custom domain name, the endpoint type is <code>"EDGE"</code>. For a regional API and its custom domain name, the endpoint type is <code>REGIONAL</code>. For a private API, the endpoint type is <code>PRIVATE</code>.',
                    ),
                  ),
                ]),
                vpcEndpointIds: v.intersect([
                  ListOfStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of VpcEndpointIds of an API (RestApi) against which to create Route53 ALIASes. It is only supported for <code>PRIVATE</code> endpoint type.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The endpoint configuration to indicate the types of endpoints an API (RestApi) or its custom domain name (DomainName) has. ',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
            ),
          ),
        ),
        securityPolicy: v.optional(
          v.pipe(
            v.picklist(['TLS_1_0', 'TLS_1_2']),
            v.description(
              'The Transport Layer Security (TLS) version + cipher suite for this DomainName. The valid values are <code>TLS_1_0</code> and <code>TLS_1_2</code>.',
            ),
          ),
        ),
        mutualTlsAuthentication: v.optional(
          v.pipe(
            v.partial(
              v.object({
                truststoreUri: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example <code>s3://bucket-name/key-name</code>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
                    ),
                  ),
                ]),
                truststoreVersion: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The mutual TLS authentication configuration for a custom domain name. If specified, API Gateway performs two-way authentication between the client and the server. Clients must present a trusted certificate to access your API.',
            ),
          ),
        ),
        ownershipVerificationCertificateArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ARN of the public certificate issued by ACM to validate ownership of your custom domain. Only required when configuring mutual TLS and using an ACM imported or private CA certificate ARN as the regionalCertificateArn.',
            ),
          ),
        ),
      }),
    )
    .output(DomainNameSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainnamesDomainNameBasepathmappingsBasePath: t.procedure
    .input(v.object({ domain_name: v.string(), base_path: v.string() }))
    .output(BasePathMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainnamesDomainNameBasepathmappingsBasePath: t.procedure
    .input(v.object({ domain_name: v.string(), base_path: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomainnamesDomainNameBasepathmappingsBasePath: t.procedure
    .input(
      v.object({
        domain_name: v.string(),
        base_path: v.string(),
        patchOperations: v.optional(
          v.pipe(
            v.array(PatchOperationSchema),
            v.description(
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            ),
          ),
        ),
      }),
    )
    .output(BasePathMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainnamesDomainName: t.procedure
    .input(v.object({ domain_name: v.string() }))
    .output(DomainNameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainnamesDomainName: t.procedure
    .input(v.object({ domain_name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomainnamesDomainName: t.procedure
    .input(
      v.object({
        domain_name: v.string(),
        patchOperations: v.optional(
          v.pipe(
            v.array(PatchOperationSchema),
            v.description(
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            ),
          ),
        ),
      }),
    )
    .output(DomainNameSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
