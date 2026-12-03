import { os } from '@orpc/server'
import { RequestCertificateRequestSchema, RequestCertificateResponseSchema } from '../components'

export const postXAmzTargetCertificateManagerRequestCertificate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CertificateManager.RequestCertificate',
    description:
      '<p>Requests an ACM certificate for use with other Amazon Web Services services. To request an ACM certificate, you must specify a fully qualified domain name (FQDN) in the <code>DomainName</code> parameter. You can also specify additional FQDNs in the <code>SubjectAlternativeNames</code> parameter. </p> <p>If you are requesting a private certificate, domain validation is not required. If you are requesting a public certificate, each domain name that you specify must be validated to verify that you own or control the domain. You can use <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-validate-dns.html">DNS validation</a> or <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-validate-email.html">email validation</a>. We recommend that you use DNS validation. ACM issues public certificates after receiving approval from the domain owner. </p> <note> <p>ACM behavior differs from the <a href="https://datatracker.ietf.org/doc/html/rfc6125#appendix-B.2">RFC 6125</a> specification of the certificate validation process. ACM first checks for a Subject Alternative Name, and, if it finds one, ignores the common name (CN).</p> </note> <p>After successful completion of the <code>RequestCertificate</code> action, there is a delay of several seconds before you can retrieve information about the new certificate.</p>',
    successDescription: 'Success',
  })
  .input(RequestCertificateRequestSchema)
  .output(RequestCertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
