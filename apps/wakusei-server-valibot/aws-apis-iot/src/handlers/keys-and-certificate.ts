import { os } from '@orpc/server'
import * as v from 'valibot'
import { CreateKeysAndCertificateResponseSchema } from '../components'

export const postKeysAndCertificate = os
  .route({
    method: 'POST',
    path: '/keys-and-certificate',
    description:
      '<p>Creates a 2048-bit RSA key pair and issues an X.509 certificate using the issued public key. You can also call <code>CreateKeysAndCertificate</code> over MQTT from a device, for more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-wo-cert.html#provision-mqtt-api">Provisioning MQTT API</a>.</p> <p> <b>Note</b> This is the only time IoT issues the private key for this certificate, so it is important to keep it in a secure location.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateKeysAndCertificate</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      setAsActive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(CreateKeysAndCertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
