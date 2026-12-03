import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AcmCertificateArnSchema,
  AllowAuthorizerOverrideSchema,
  AuthorizerNameSchema,
  CreateDomainConfigurationResponseSchema,
  DeleteDomainConfigurationResponseSchema,
  DescribeDomainConfigurationResponseSchema,
  ListDomainConfigurationsResponseSchema,
  TagSchema,
  UpdateDomainConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const domainConfigurationsRouter = t.router({
  getDomainConfigurationsDomainConfigurationName: t.procedure
    .input(
      v.object({
        domainConfigurationName: v.pipe(
          v.string(),
          v.regex(/[\w.:-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DescribeDomainConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDomainConfigurationsDomainConfigurationName: t.procedure
    .input(
      v.object({
        domainConfigurationName: v.pipe(
          v.string(),
          v.regex(/[\w.:-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        authorizerConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                defaultAuthorizerName: v.intersect([
                  AuthorizerNameSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the authorization service for a domain configuration.',
                    ),
                  ),
                ]),
                allowAuthorizerOverride: v.intersect([
                  AllowAuthorizerOverrideSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "A Boolean that specifies whether the domain configuration's authorization service can be overridden.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description('An object that specifies the authorization service for a domain.'),
          ),
        ),
        domainConfigurationStatus: v.optional(
          v.pipe(
            v.picklist(['ENABLED', 'DISABLED']),
            v.description('The status to which the domain configuration should be updated.'),
          ),
        ),
        removeAuthorizerConfig: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Removes the authorization configuration from a domain.'),
          ),
        ),
      }),
    )
    .output(UpdateDomainConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainConfigurationsDomainConfigurationName: t.procedure
    .input(
      v.object({
        domainConfigurationName: v.pipe(
          v.string(),
          v.regex(/[\w.-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        domainName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(253)),
            v.description('The name of the domain.'),
          ),
        ),
        serverCertificateArns: v.optional(
          v.pipe(
            v.pipe(v.array(AcmCertificateArnSchema), v.minLength(0), v.maxLength(1)),
            v.description(
              'The ARNs of the certificates that IoT passes to the device during the TLS handshake. Currently you can specify only one certificate ARN. This value is not required for Amazon Web Services-managed domains.',
            ),
          ),
        ),
        validationCertificateArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:aws(-cn|-us-gov|-iso-b|-iso)?:acm:[a-z]{2}-(gov-|iso-|isob-)?[a-z]{4,9}-\d{1}:\d{12}:certificate\/[a-zA-Z0-9\/-]+/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(2048),
            ),
            v.description(
              'The certificate used to validate the server certificate and prove domain name ownership. This certificate must be signed by a public certificate authority. This value is not required for Amazon Web Services-managed domains.',
            ),
          ),
        ),
        authorizerConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                defaultAuthorizerName: v.intersect([
                  AuthorizerNameSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the authorization service for a domain configuration.',
                    ),
                  ),
                ]),
                allowAuthorizerOverride: v.intersect([
                  AllowAuthorizerOverrideSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "A Boolean that specifies whether the domain configuration's authorization service can be overridden.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description('An object that specifies the authorization service for a domain.'),
          ),
        ),
        serviceType: v.optional(
          v.pipe(
            v.picklist(['DATA', 'CREDENTIAL_PROVIDER', 'JOBS']),
            v.description(
              '<p>The type of service delivered by the endpoint.</p> <note> <p>Amazon Web Services IoT Core currently supports only the <code>DATA</code> service type.</p> </note>',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description(
              '<p>Metadata which can be used to manage the domain configuration.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
            ),
          ),
        ),
      }),
    )
    .output(CreateDomainConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainConfigurationsDomainConfigurationName: t.procedure
    .input(
      v.object({
        domainConfigurationName: v.pipe(
          v.string(),
          v.regex(/[\w.-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DeleteDomainConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainConfigurations: t.procedure
    .input(
      v.partial(
        v.object({
          marker: v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/]+={0,2}/), v.maxCodePoints(1024)),
          pageSize: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          serviceType: v.picklist(['DATA', 'CREDENTIAL_PROVIDER', 'JOBS']),
        }),
      ),
    )
    .output(ListDomainConfigurationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
