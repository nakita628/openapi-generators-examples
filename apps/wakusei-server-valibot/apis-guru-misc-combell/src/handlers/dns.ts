import { os } from '@orpc/server'
import * as v from 'valibot'
import { DnsRecordSchema } from '../components'

export const getDnsDomainNameRecords = os
  .route({
    method: 'GET',
    path: '/dns/{domainName}/records',
    tags: ['DNS records'],
    summary: 'Get records',
    successDescription: 'Success',
  })
  .input(
    v.object({
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('The domain name.')),
      skip: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description('The number of items to skip in the resultset.'),
        ),
      ),
      take: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description(
            'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          ),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Filters records matching the type. Most other filters only apply when this filter is specified.',
          ),
        ),
      ),
      record_name: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Filters records matching the record name. This filter only applies to lookups of A, CNAME, TXT, CAA, ALIAS and TLSA records.',
          ),
        ),
      ),
      service: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Filters records for the service. This filter only applies to lookups of SRV records.',
          ),
        ),
      ),
    }),
  )
  .output(v.array(DnsRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDnsDomainNameRecords = os
  .route({
    method: 'POST',
    path: '/dns/{domainName}/records',
    tags: ['DNS records'],
    summary: 'Create a record',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('The domain name.')),
      content: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Variable data depending on the record type.\r\n<ul><li>A: the IPv4 address.</li><li>CNAME: canonical name of an alias.</li><li>MX: fully qualified domain name of a mail host.</li><li>SRV: does not apply. Data for the SRV records can be found in specific properties.</li><li>TXT: free form text data.</li><li>CAA: format should match specific values for flag, tag and ca: "{flag} {tag} {ca}".\r\n        <ul><li>The flag. The values 128 (critical) or 0 (non-critical) are expected, with 0 as the default.</li><li>The tag. A tag specifies which actions an authorized CA can take in terms of issuing SSL/TLS certificates.<br /><ul><li>The value "issue": explicitly authorizes a single certificate authority to issue a certificate (any type) for the hostname.</li><li>The value "issuewild": explicitly authorizes a single certificate authority to issue a wildcard certificate (and only wildcard) for the hostname.</li><li>The value "iodef": specifies a URL to which a certificate authority may report policy violations.</li></ul></li><li>The ca. This is the domain of the CA (Certification Authority) that has the authority to issue certificates for the domain in question. If the value is a semicolon (;), it means that no CA has the authority to issue a certificate for that domain.</li></ul></li><li>ALIAS: canonical name of an alias.</li><li>TLSA: format should match specific values for usage, selector, matching type and data: "{usage} {selector} {matching_type} {data}"\r\n        <ul><li>The usage. The first field after the TLSA text in the DNS RR, specifies how to verify the certificate.<br /><ul><li>A value of 0 is for what is commonly called CA constraint (and PKIX-TA). The certificate provided when establishing TLS must be issued by the listed root-CA or one of its intermediate CAs, with a valid certification path to a root-CA already trusted by the application doing the verification.</li><li>A value of 1 is for what is commonly called Service certificate constraint (and PKIX-EE). The certificate used must match the TLSA record exactly, and it must also pass PKIX certification path validation to a trusted root-CA.</li><li>A value of 2 is for what is commonly called Trust Anchor Assertion (and DANE-TA). The certificate used has a valid certification path pointing back to the certificate mention in this record, but there is no need for it to pass the PKIX certification path validation to a trusted root-CA.</li><li>A value of 3 is for what is commonly called Domain issued certificate (and DANE-EE). The services uses a self-signed certificate. It is not signed by anyone else, and is exactly this record.</li></ul></li><li>The selector. When connecting to the service and a certificate is received, the selector field specifies which parts of it should be checked.<br /><ul><li>A value of 0 means to select the entire certificate for matching.</li><li>A value of 1 means to select just the public key for certificate matching. Matching the public key is often sufficient, as this is likely to be unique.</li></ul></li><li>The matching type.<br /><ul><li>A type of 0 means the entire information selected is present in the certificate association data.</li><li>A type of 1 means to do a SHA-256 hash of the selected data.</li><li>A type of 2 means to do a SHA-512 hash of the selected data.</li></ul></li><li>The actual data to be matched given the settings of the other fields. This is a long text string of hexadecimal data.</li></ul></li></ul>',
          ),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The id of the record\r\nThis value is ignored for creation of new records.',
          ),
        ),
      ),
      port: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The port for SRV records.<br />\r\nThe value MUST be a positive integer.<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
          ),
        ),
      ),
      priority: v.optional(
        v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            10,
          ),
          v.description(
            'The priority for MX or SRV records.<br />\r\nA lower value means more preferred.<br />\r\nThe value MUST be a positive integer less or equal to 9999.',
          ),
        ),
      ),
      protocol: v.optional(
        v.pipe(
          v.optional(v.string(), 'TCP'),
          v.description(
            'Used for the creation of SRV records. Possible options: TCP, UDP, ...<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
          ),
        ),
      ),
      record_name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The name of the record.<br />\r\nThis is the host name, alias defined by the record.<br />\r\nAn empty record or '@' is equal to the domain name.<br />\r\nApplies to A, MX, CNAME, TXT, CAA, ALIAS and TLSA records.<br />\r\nWhen type is TLSA the recommended value format is port number, protocol and host: _25._tcp.<br />\r\nDoes not apply for SRV records.",
          ),
        ),
      ),
      service: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The symbolic name of the desired service for SRV records.<br />\r\nEditing the value is not possible. You should add a new SRV record and can delete the existing record.',
          ),
        ),
      ),
      target: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The canonical hostname of the machine providing the service for SRV records.<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
          ),
        ),
      ),
      ttl: v.optional(
        v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            3600,
          ),
          v.description(
            'Time to live of the record in seconds.<br />\r\nIt defines the time frame that clients can cache the information.<br />\r\nThe value MUST be between 60 and 86400. The default value is 3600 (= 1 hour).',
          ),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.string(),
          v.description('The type of the record (A, MX, CNAME, SRV, TXT, CAA, ALIAS and TLSA).'),
        ),
      ),
      weight: v.optional(
        v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            0,
          ),
          v.description(
            'The weight for SRV records with the same priority.<br />\r\nA higher value means more preferred.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDnsDomainNameRecordsRecordId = os
  .route({
    method: 'GET',
    path: '/dns/{domainName}/records/{recordId}',
    tags: ['DNS records'],
    summary: 'Get specific record',
    successDescription: 'Success',
  })
  .input(
    v.object({
      domainName: v.string(),
      recordId: v.string(),
      domain_name: v.pipe(v.string(), v.description('The domain name.')),
      record_id: v.pipe(v.string(), v.description('The id of the record.')),
    }),
  )
  .output(DnsRecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDnsDomainNameRecordsRecordId = os
  .route({
    method: 'PUT',
    path: '/dns/{domainName}/records/{recordId}',
    tags: ['DNS records'],
    summary: 'Edit a record',
    successDescription: 'Success',
  })
  .input(
    v.object({
      domainName: v.string(),
      recordId: v.string(),
      domain_name: v.pipe(v.string(), v.description('The domain name.')),
      record_id: v.pipe(v.string(), v.description('The id of the record.')),
      content: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Variable data depending on the record type.\r\n<ul><li>A: the IPv4 address.</li><li>CNAME: canonical name of an alias.</li><li>MX: fully qualified domain name of a mail host.</li><li>SRV: does not apply. Data for the SRV records can be found in specific properties.</li><li>TXT: free form text data.</li><li>CAA: format should match specific values for flag, tag and ca: "{flag} {tag} {ca}".\r\n        <ul><li>The flag. The values 128 (critical) or 0 (non-critical) are expected, with 0 as the default.</li><li>The tag. A tag specifies which actions an authorized CA can take in terms of issuing SSL/TLS certificates.<br /><ul><li>The value "issue": explicitly authorizes a single certificate authority to issue a certificate (any type) for the hostname.</li><li>The value "issuewild": explicitly authorizes a single certificate authority to issue a wildcard certificate (and only wildcard) for the hostname.</li><li>The value "iodef": specifies a URL to which a certificate authority may report policy violations.</li></ul></li><li>The ca. This is the domain of the CA (Certification Authority) that has the authority to issue certificates for the domain in question. If the value is a semicolon (;), it means that no CA has the authority to issue a certificate for that domain.</li></ul></li><li>ALIAS: canonical name of an alias.</li><li>TLSA: format should match specific values for usage, selector, matching type and data: "{usage} {selector} {matching_type} {data}"\r\n        <ul><li>The usage. The first field after the TLSA text in the DNS RR, specifies how to verify the certificate.<br /><ul><li>A value of 0 is for what is commonly called CA constraint (and PKIX-TA). The certificate provided when establishing TLS must be issued by the listed root-CA or one of its intermediate CAs, with a valid certification path to a root-CA already trusted by the application doing the verification.</li><li>A value of 1 is for what is commonly called Service certificate constraint (and PKIX-EE). The certificate used must match the TLSA record exactly, and it must also pass PKIX certification path validation to a trusted root-CA.</li><li>A value of 2 is for what is commonly called Trust Anchor Assertion (and DANE-TA). The certificate used has a valid certification path pointing back to the certificate mention in this record, but there is no need for it to pass the PKIX certification path validation to a trusted root-CA.</li><li>A value of 3 is for what is commonly called Domain issued certificate (and DANE-EE). The services uses a self-signed certificate. It is not signed by anyone else, and is exactly this record.</li></ul></li><li>The selector. When connecting to the service and a certificate is received, the selector field specifies which parts of it should be checked.<br /><ul><li>A value of 0 means to select the entire certificate for matching.</li><li>A value of 1 means to select just the public key for certificate matching. Matching the public key is often sufficient, as this is likely to be unique.</li></ul></li><li>The matching type.<br /><ul><li>A type of 0 means the entire information selected is present in the certificate association data.</li><li>A type of 1 means to do a SHA-256 hash of the selected data.</li><li>A type of 2 means to do a SHA-512 hash of the selected data.</li></ul></li><li>The actual data to be matched given the settings of the other fields. This is a long text string of hexadecimal data.</li></ul></li></ul>',
          ),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The id of the record\r\nThis value is ignored for creation of new records.',
          ),
        ),
      ),
      port: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The port for SRV records.<br />\r\nThe value MUST be a positive integer.<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
          ),
        ),
      ),
      priority: v.optional(
        v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            10,
          ),
          v.description(
            'The priority for MX or SRV records.<br />\r\nA lower value means more preferred.<br />\r\nThe value MUST be a positive integer less or equal to 9999.',
          ),
        ),
      ),
      protocol: v.optional(
        v.pipe(
          v.optional(v.string(), 'TCP'),
          v.description(
            'Used for the creation of SRV records. Possible options: TCP, UDP, ...<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
          ),
        ),
      ),
      record_name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The name of the record.<br />\r\nThis is the host name, alias defined by the record.<br />\r\nAn empty record or '@' is equal to the domain name.<br />\r\nApplies to A, MX, CNAME, TXT, CAA, ALIAS and TLSA records.<br />\r\nWhen type is TLSA the recommended value format is port number, protocol and host: _25._tcp.<br />\r\nDoes not apply for SRV records.",
          ),
        ),
      ),
      service: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The symbolic name of the desired service for SRV records.<br />\r\nEditing the value is not possible. You should add a new SRV record and can delete the existing record.',
          ),
        ),
      ),
      target: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The canonical hostname of the machine providing the service for SRV records.<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
          ),
        ),
      ),
      ttl: v.optional(
        v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            3600,
          ),
          v.description(
            'Time to live of the record in seconds.<br />\r\nIt defines the time frame that clients can cache the information.<br />\r\nThe value MUST be between 60 and 86400. The default value is 3600 (= 1 hour).',
          ),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.string(),
          v.description('The type of the record (A, MX, CNAME, SRV, TXT, CAA, ALIAS and TLSA).'),
        ),
      ),
      weight: v.optional(
        v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            0,
          ),
          v.description(
            'The weight for SRV records with the same priority.<br />\r\nA higher value means more preferred.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDnsDomainNameRecordsRecordId = os
  .route({
    method: 'DELETE',
    path: '/dns/{domainName}/records/{recordId}',
    tags: ['DNS records'],
    summary: 'Delete a record',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      domainName: v.string(),
      recordId: v.string(),
      domain_name: v.pipe(v.string(), v.description('The domain name.')),
      record_id: v.pipe(v.string(), v.description('The id of the record.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
