import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AccountDetailSchema,
  AccountSchema,
  AntiSpamTypesSchema,
  AssetTypeSchema,
  CreateAccountSchema,
  CreateMailboxRequestSchema,
  CreateMySqlDatabaseSchema,
  CreateSslCertificateRequestSchema,
  DnsRecordSchema,
  DomainDetailSchema,
  DomainSchema,
  LinuxHostingDetailSchema,
  LinuxHostingSchema,
  MailZoneSchema,
  MailboxDetailSchema,
  MailboxSchema,
  MySqlDatabaseSchema,
  MySqlUserSchema,
  PhpVersionSchema,
  ProvisioningJobInfoSchema,
  RegisterDomainSchema,
  ScheduledTaskSchema,
  ServicepackSchema,
  SshKeyDetailSchema,
  SshKeySchema,
  SslCertificateDetailSchema,
  SslCertificateFileFormatSchema,
  SslCertificateRequestDetailSchema,
  SslCertificateRequestSchema,
  SslCertificateSchema,
  TransferDomainSchema,
  WindowsHostingDetailSchema,
  WindowsHostingSchema,
} from './components'

export const contract = {
  getAccounts: oc
    .route({
      method: 'GET',
      path: '/accounts',
      tags: ['Accounts'],
      summary: 'Overview of accounts',
      successDescription: 'Success',
    })
    .input(
      z.object({
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The number of items to skip in the resultset.' })
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          })
          .exactOptional(),
        asset_type: AssetTypeSchema.exactOptional(),
        identifier: z
          .string()
          .nullable()
          .meta({ description: 'Return only accounts, matching the specified identifier.' })
          .exactOptional(),
      }),
    )
    .output(z.array(AccountSchema)),
  postAccounts: oc
    .route({
      method: 'POST',
      path: '/accounts',
      tags: ['Accounts'],
      summary: 'Create a new account',
      description:
        'The creation of an account requires some background processing. There is no instant feedback of the creation status.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(CreateAccountSchema),
  getAccountsAccountId: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}',
      tags: ['Accounts'],
      summary: 'Get a specific account',
      successDescription: 'Success',
    })
    .input(
      z.object({
        accountId: z.string(),
        account_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The id of the account.' }),
      }),
    )
    .output(AccountDetailSchema),
  getDnsDomainNameRecords: oc
    .route({
      method: 'GET',
      path: '/dns/{domainName}/records',
      tags: ['DNS records'],
      summary: 'Get records',
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'The domain name.' }),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The number of items to skip in the resultset.' })
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          })
          .exactOptional(),
        type: z
          .string()
          .nullable()
          .meta({
            description:
              'Filters records matching the type. Most other filters only apply when this filter is specified.',
          })
          .exactOptional(),
        record_name: z
          .string()
          .nullable()
          .meta({
            description:
              'Filters records matching the record name. This filter only applies to lookups of A, CNAME, TXT, CAA, ALIAS and TLSA records.',
          })
          .exactOptional(),
        service: z
          .string()
          .nullable()
          .meta({
            description:
              'Filters records for the service. This filter only applies to lookups of SRV records.',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(DnsRecordSchema)),
  postDnsDomainNameRecords: oc
    .route({
      method: 'POST',
      path: '/dns/{domainName}/records',
      tags: ['DNS records'],
      summary: 'Create a record',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'The domain name.' }),
        content: z
          .string()
          .meta({
            description:
              'Variable data depending on the record type.\r\n<ul><li>A: the IPv4 address.</li><li>CNAME: canonical name of an alias.</li><li>MX: fully qualified domain name of a mail host.</li><li>SRV: does not apply. Data for the SRV records can be found in specific properties.</li><li>TXT: free form text data.</li><li>CAA: format should match specific values for flag, tag and ca: "{flag} {tag} {ca}".\r\n        <ul><li>The flag. The values 128 (critical) or 0 (non-critical) are expected, with 0 as the default.</li><li>The tag. A tag specifies which actions an authorized CA can take in terms of issuing SSL/TLS certificates.<br /><ul><li>The value "issue": explicitly authorizes a single certificate authority to issue a certificate (any type) for the hostname.</li><li>The value "issuewild": explicitly authorizes a single certificate authority to issue a wildcard certificate (and only wildcard) for the hostname.</li><li>The value "iodef": specifies a URL to which a certificate authority may report policy violations.</li></ul></li><li>The ca. This is the domain of the CA (Certification Authority) that has the authority to issue certificates for the domain in question. If the value is a semicolon (;), it means that no CA has the authority to issue a certificate for that domain.</li></ul></li><li>ALIAS: canonical name of an alias.</li><li>TLSA: format should match specific values for usage, selector, matching type and data: "{usage} {selector} {matching_type} {data}"\r\n        <ul><li>The usage. The first field after the TLSA text in the DNS RR, specifies how to verify the certificate.<br /><ul><li>A value of 0 is for what is commonly called CA constraint (and PKIX-TA). The certificate provided when establishing TLS must be issued by the listed root-CA or one of its intermediate CAs, with a valid certification path to a root-CA already trusted by the application doing the verification.</li><li>A value of 1 is for what is commonly called Service certificate constraint (and PKIX-EE). The certificate used must match the TLSA record exactly, and it must also pass PKIX certification path validation to a trusted root-CA.</li><li>A value of 2 is for what is commonly called Trust Anchor Assertion (and DANE-TA). The certificate used has a valid certification path pointing back to the certificate mention in this record, but there is no need for it to pass the PKIX certification path validation to a trusted root-CA.</li><li>A value of 3 is for what is commonly called Domain issued certificate (and DANE-EE). The services uses a self-signed certificate. It is not signed by anyone else, and is exactly this record.</li></ul></li><li>The selector. When connecting to the service and a certificate is received, the selector field specifies which parts of it should be checked.<br /><ul><li>A value of 0 means to select the entire certificate for matching.</li><li>A value of 1 means to select just the public key for certificate matching. Matching the public key is often sufficient, as this is likely to be unique.</li></ul></li><li>The matching type.<br /><ul><li>A type of 0 means the entire information selected is present in the certificate association data.</li><li>A type of 1 means to do a SHA-256 hash of the selected data.</li><li>A type of 2 means to do a SHA-512 hash of the selected data.</li></ul></li><li>The actual data to be matched given the settings of the other fields. This is a long text string of hexadecimal data.</li></ul></li></ul>',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The id of the record\r\nThis value is ignored for creation of new records.',
          })
          .exactOptional(),
        port: z
          .int32()
          .meta({
            description:
              'The port for SRV records.<br />\r\nThe value MUST be a positive integer.<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
          })
          .exactOptional(),
        priority: z
          .int32()
          .default(10)
          .meta({
            description:
              'The priority for MX or SRV records.<br />\r\nA lower value means more preferred.<br />\r\nThe value MUST be a positive integer less or equal to 9999.',
          })
          .exactOptional(),
        protocol: z
          .string()
          .default('TCP')
          .meta({
            description:
              'Used for the creation of SRV records. Possible options: TCP, UDP, ...<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
          })
          .exactOptional(),
        record_name: z
          .string()
          .meta({
            description:
              "The name of the record.<br />\r\nThis is the host name, alias defined by the record.<br />\r\nAn empty record or '@' is equal to the domain name.<br />\r\nApplies to A, MX, CNAME, TXT, CAA, ALIAS and TLSA records.<br />\r\nWhen type is TLSA the recommended value format is port number, protocol and host: _25._tcp.<br />\r\nDoes not apply for SRV records.",
          })
          .exactOptional(),
        service: z
          .string()
          .meta({
            description:
              'The symbolic name of the desired service for SRV records.<br />\r\nEditing the value is not possible. You should add a new SRV record and can delete the existing record.',
          })
          .exactOptional(),
        target: z
          .string()
          .meta({
            description:
              'The canonical hostname of the machine providing the service for SRV records.<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
          })
          .exactOptional(),
        ttl: z
          .int32()
          .default(3600)
          .meta({
            description:
              'Time to live of the record in seconds.<br />\r\nIt defines the time frame that clients can cache the information.<br />\r\nThe value MUST be between 60 and 86400. The default value is 3600 (= 1 hour).',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description: 'The type of the record (A, MX, CNAME, SRV, TXT, CAA, ALIAS and TLSA).',
          })
          .exactOptional(),
        weight: z
          .int32()
          .default(0)
          .meta({
            description:
              'The weight for SRV records with the same priority.<br />\r\nA higher value means more preferred.',
          })
          .exactOptional(),
      }),
    ),
  getDnsDomainNameRecordsRecordId: oc
    .route({
      method: 'GET',
      path: '/dns/{domainName}/records/{recordId}',
      tags: ['DNS records'],
      summary: 'Get specific record',
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        recordId: z.string(),
        domain_name: z.string().meta({ description: 'The domain name.' }),
        record_id: z.string().meta({ description: 'The id of the record.' }),
      }),
    )
    .output(DnsRecordSchema),
  putDnsDomainNameRecordsRecordId: oc
    .route({
      method: 'PUT',
      path: '/dns/{domainName}/records/{recordId}',
      tags: ['DNS records'],
      summary: 'Edit a record',
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        recordId: z.string(),
        domain_name: z.string().meta({ description: 'The domain name.' }),
        record_id: z.string().meta({ description: 'The id of the record.' }),
        content: z
          .string()
          .meta({
            description:
              'Variable data depending on the record type.\r\n<ul><li>A: the IPv4 address.</li><li>CNAME: canonical name of an alias.</li><li>MX: fully qualified domain name of a mail host.</li><li>SRV: does not apply. Data for the SRV records can be found in specific properties.</li><li>TXT: free form text data.</li><li>CAA: format should match specific values for flag, tag and ca: "{flag} {tag} {ca}".\r\n        <ul><li>The flag. The values 128 (critical) or 0 (non-critical) are expected, with 0 as the default.</li><li>The tag. A tag specifies which actions an authorized CA can take in terms of issuing SSL/TLS certificates.<br /><ul><li>The value "issue": explicitly authorizes a single certificate authority to issue a certificate (any type) for the hostname.</li><li>The value "issuewild": explicitly authorizes a single certificate authority to issue a wildcard certificate (and only wildcard) for the hostname.</li><li>The value "iodef": specifies a URL to which a certificate authority may report policy violations.</li></ul></li><li>The ca. This is the domain of the CA (Certification Authority) that has the authority to issue certificates for the domain in question. If the value is a semicolon (;), it means that no CA has the authority to issue a certificate for that domain.</li></ul></li><li>ALIAS: canonical name of an alias.</li><li>TLSA: format should match specific values for usage, selector, matching type and data: "{usage} {selector} {matching_type} {data}"\r\n        <ul><li>The usage. The first field after the TLSA text in the DNS RR, specifies how to verify the certificate.<br /><ul><li>A value of 0 is for what is commonly called CA constraint (and PKIX-TA). The certificate provided when establishing TLS must be issued by the listed root-CA or one of its intermediate CAs, with a valid certification path to a root-CA already trusted by the application doing the verification.</li><li>A value of 1 is for what is commonly called Service certificate constraint (and PKIX-EE). The certificate used must match the TLSA record exactly, and it must also pass PKIX certification path validation to a trusted root-CA.</li><li>A value of 2 is for what is commonly called Trust Anchor Assertion (and DANE-TA). The certificate used has a valid certification path pointing back to the certificate mention in this record, but there is no need for it to pass the PKIX certification path validation to a trusted root-CA.</li><li>A value of 3 is for what is commonly called Domain issued certificate (and DANE-EE). The services uses a self-signed certificate. It is not signed by anyone else, and is exactly this record.</li></ul></li><li>The selector. When connecting to the service and a certificate is received, the selector field specifies which parts of it should be checked.<br /><ul><li>A value of 0 means to select the entire certificate for matching.</li><li>A value of 1 means to select just the public key for certificate matching. Matching the public key is often sufficient, as this is likely to be unique.</li></ul></li><li>The matching type.<br /><ul><li>A type of 0 means the entire information selected is present in the certificate association data.</li><li>A type of 1 means to do a SHA-256 hash of the selected data.</li><li>A type of 2 means to do a SHA-512 hash of the selected data.</li></ul></li><li>The actual data to be matched given the settings of the other fields. This is a long text string of hexadecimal data.</li></ul></li></ul>',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The id of the record\r\nThis value is ignored for creation of new records.',
          })
          .exactOptional(),
        port: z
          .int32()
          .meta({
            description:
              'The port for SRV records.<br />\r\nThe value MUST be a positive integer.<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
          })
          .exactOptional(),
        priority: z
          .int32()
          .default(10)
          .meta({
            description:
              'The priority for MX or SRV records.<br />\r\nA lower value means more preferred.<br />\r\nThe value MUST be a positive integer less or equal to 9999.',
          })
          .exactOptional(),
        protocol: z
          .string()
          .default('TCP')
          .meta({
            description:
              'Used for the creation of SRV records. Possible options: TCP, UDP, ...<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
          })
          .exactOptional(),
        record_name: z
          .string()
          .meta({
            description:
              "The name of the record.<br />\r\nThis is the host name, alias defined by the record.<br />\r\nAn empty record or '@' is equal to the domain name.<br />\r\nApplies to A, MX, CNAME, TXT, CAA, ALIAS and TLSA records.<br />\r\nWhen type is TLSA the recommended value format is port number, protocol and host: _25._tcp.<br />\r\nDoes not apply for SRV records.",
          })
          .exactOptional(),
        service: z
          .string()
          .meta({
            description:
              'The symbolic name of the desired service for SRV records.<br />\r\nEditing the value is not possible. You should add a new SRV record and can delete the existing record.',
          })
          .exactOptional(),
        target: z
          .string()
          .meta({
            description:
              'The canonical hostname of the machine providing the service for SRV records.<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
          })
          .exactOptional(),
        ttl: z
          .int32()
          .default(3600)
          .meta({
            description:
              'Time to live of the record in seconds.<br />\r\nIt defines the time frame that clients can cache the information.<br />\r\nThe value MUST be between 60 and 86400. The default value is 3600 (= 1 hour).',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description: 'The type of the record (A, MX, CNAME, SRV, TXT, CAA, ALIAS and TLSA).',
          })
          .exactOptional(),
        weight: z
          .int32()
          .default(0)
          .meta({
            description:
              'The weight for SRV records with the same priority.<br />\r\nA higher value means more preferred.',
          })
          .exactOptional(),
      }),
    ),
  deleteDnsDomainNameRecordsRecordId: oc
    .route({
      method: 'DELETE',
      path: '/dns/{domainName}/records/{recordId}',
      tags: ['DNS records'],
      summary: 'Delete a record',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        recordId: z.string(),
        domain_name: z.string().meta({ description: 'The domain name.' }),
        record_id: z.string().meta({ description: 'The id of the record.' }),
      }),
    ),
  getDomains: oc
    .route({
      method: 'GET',
      path: '/domains',
      tags: ['Domains'],
      summary: 'Overviews of domains',
      successDescription: 'Success',
    })
    .input(
      z.object({
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The number of items to skip in the resultset.' })
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(DomainSchema)),
  postDomainsRegistrations: oc
    .route({
      method: 'POST',
      path: '/domains/registrations',
      tags: ['Domains'],
      summary: 'Register a domain',
      description:
        "Registers an available domain.<br />Domain names with extension '.ca' are only available for registrants with country code 'CA'.",
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(RegisterDomainSchema),
  postDomainsTransfers: oc
    .route({
      method: 'POST',
      path: '/domains/transfers',
      tags: ['Domains'],
      summary: 'Transfer a domain',
      description:
        "Transfers a domain with a transfer authorization code.<br />Domain names with extension '.ca' are only available for registrants with country code 'CA'.",
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(TransferDomainSchema),
  getDomainsDomainName: oc
    .route({
      method: 'GET',
      path: '/domains/{domainName}',
      tags: ['Domains'],
      summary: 'Details of a domain',
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'The domain name' }),
      }),
    )
    .output(DomainDetailSchema),
  putDomainsDomainNameNameservers: oc
    .route({
      method: 'PUT',
      path: '/domains/{domainName}/nameservers',
      tags: ['Domains'],
      summary: 'Edit domain name servers',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'The domain name' }),
        name_servers: z
          .array(z.string())
          .meta({ description: 'List of name servers.' })
          .exactOptional(),
      }),
    ),
  putDomainsDomainNameRenew: oc
    .route({
      method: 'PUT',
      path: '/domains/{domainName}/renew',
      tags: ['Domains'],
      summary: 'Edit domain name renew state',
      description:
        "Allowed if can_toggle_renew is true on the domain detail:<br /><ul><li>If there are no unpaid invoices for the domain name anymore.</li><li>If the renewal won't start within 1 month.</li></ul>\r\nAllowed if the requesting user has the finance role.",
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'The domain name' }),
        will_renew: z.boolean().meta({ description: 'Indication of renewal.' }).exactOptional(),
      }),
    ),
  getLinuxhostings: oc
    .route({
      method: 'GET',
      path: '/linuxhostings',
      tags: ['Linux hostings'],
      summary: 'Overview of linux hostings',
      successDescription: 'Success',
    })
    .input(
      z.object({
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The number of items to skip in the resultset.' })
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(LinuxHostingSchema)),
  getLinuxhostingsDomainName: oc
    .route({
      method: 'GET',
      path: '/linuxhostings/{domainName}',
      tags: ['Linux hostings'],
      summary: 'Linux hosting detail',
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'The Linux hosting domain name.' }),
      }),
    )
    .output(LinuxHostingDetailSchema),
  putLinuxhostingsDomainNameFtpConfiguration: oc
    .route({
      method: 'PUT',
      path: '/linuxhostings/{domainName}/ftp/configuration',
      tags: ['Linux hostings'],
      summary: 'Configure FTP',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        enabled: z.boolean().meta({ description: 'Enable or disable FTP.' }).exactOptional(),
      }),
    ),
  putLinuxhostingsDomainNamePhpsettingsApcu: oc
    .route({
      method: 'PUT',
      path: '/linuxhostings/{domainName}/phpsettings/apcu',
      tags: ['Linux hostings'],
      summary: 'Configure PHP APCu setting',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'Linux hosting domain name' }),
        apcu_size: z.int32().meta({ description: 'The APcu size.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Enables or disables APC.' }).exactOptional(),
      }),
    ),
  getLinuxhostingsDomainNamePhpsettingsAvailableversions: oc
    .route({
      method: 'GET',
      path: '/linuxhostings/{domainName}/phpsettings/availableversions',
      tags: ['Linux hostings'],
      summary: 'Get the available PHP versions.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
      }),
    )
    .output(z.array(PhpVersionSchema)),
  putLinuxhostingsDomainNamePhpsettingsMemorylimit: oc
    .route({
      method: 'PUT',
      path: '/linuxhostings/{domainName}/phpsettings/memorylimit',
      tags: ['Linux hostings'],
      summary: 'Configure PHP memory limit',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        memory_limit: z.int32().meta({ description: 'The php memory limit' }).exactOptional(),
      }),
    ),
  putLinuxhostingsDomainNamePhpsettingsVersion: oc
    .route({
      method: 'PUT',
      path: '/linuxhostings/{domainName}/phpsettings/version',
      tags: ['Linux hostings'],
      summary: 'Change the Linux hosting PHP version.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        version: z.string().meta({ description: 'Php version' }).exactOptional(),
      }),
    ),
  getLinuxhostingsDomainNameScheduledtasks: oc
    .route({
      method: 'GET',
      path: '/linuxhostings/{domainName}/scheduledtasks',
      tags: ['Linux hostings'],
      summary: 'Overview of scheduled tasks',
      description: 'Manage scheduled tasks which are also manageable via the control panel.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
      }),
    )
    .output(z.array(ScheduledTaskSchema)),
  postLinuxhostingsDomainNameScheduledtasks: oc
    .route({
      method: 'POST',
      path: '/linuxhostings/{domainName}/scheduledtasks',
      tags: ['Linux hostings'],
      summary: 'Add a scheduled task',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        cron_expression: z
          .string()
          .meta({
            description:
              'Cron expression of scheduled task.<br />\r\n5-digit expressions (*/5 * * * *) are required in the following sequence:<br /><ul><li>Minute (0 - 59, also */5, */10, */15 and */30 as every 5 minutes, every 10 minutes, every quarter or every half-hour are allowed)</li><li>Hour (0 - 23, also * as every hour is allowed)</li><li>Day of the month (1 - 31, also * as every day is allowed)</li><li>Month (1 - 12 as January to December, also * as every month is allowed)</li><li>Day of the week (1 - 7 as Monday to Sunday, also * as every day is allowed)</li></ul>',
          })
          .exactOptional(),
        enabled: z.boolean().meta({ description: 'Enabled.' }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The id of the scheduled task.<br />\r\nThis value is ignored for creation of new scheduled tasks.',
          })
          .exactOptional(),
        script_location: z
          .string()
          .meta({ description: 'Absolute path from this linux hosting to execute.' })
          .exactOptional(),
      }),
    ),
  getLinuxhostingsDomainNameScheduledtasksScheduledTaskId: oc
    .route({
      method: 'GET',
      path: '/linuxhostings/{domainName}/scheduledtasks/{scheduledTaskId}',
      tags: ['Linux hostings'],
      summary: 'Get scheduled task detail',
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        scheduledTaskId: z.string(),
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        scheduled_task_id: z.string().meta({ description: 'Id of the scheduled task.' }),
      }),
    )
    .output(ScheduledTaskSchema),
  putLinuxhostingsDomainNameScheduledtasksScheduledTaskId: oc
    .route({
      method: 'PUT',
      path: '/linuxhostings/{domainName}/scheduledtasks/{scheduledTaskId}',
      tags: ['Linux hostings'],
      summary: 'Configure a scheduled task',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        scheduledTaskId: z.string(),
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        scheduled_task_id: z.string().meta({ description: 'Id of the scheduled task.' }),
        cron_expression: z
          .string()
          .meta({
            description:
              'Cron expression of scheduled task.<br />\r\n5-digit expressions (*/5 * * * *) are required in the following sequence:<br /><ul><li>Minute (0 - 59, also */5, */10, */15 and */30 as every 5 minutes, every 10 minutes, every quarter or every half-hour are allowed)</li><li>Hour (0 - 23, also * as every hour is allowed)</li><li>Day of the month (1 - 31, also * as every day is allowed)</li><li>Month (1 - 12 as January to December, also * as every month is allowed)</li><li>Day of the week (1 - 7 as Monday to Sunday, also * as every day is allowed)</li></ul>',
          })
          .exactOptional(),
        enabled: z.boolean().meta({ description: 'Enabled.' }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The id of the scheduled task.<br />\r\nThis value is ignored for creation of new scheduled tasks.',
          })
          .exactOptional(),
        script_location: z
          .string()
          .meta({ description: 'Absolute path from this linux hosting to execute.' })
          .exactOptional(),
      }),
    ),
  deleteLinuxhostingsDomainNameScheduledtasksScheduledTaskId: oc
    .route({
      method: 'DELETE',
      path: '/linuxhostings/{domainName}/scheduledtasks/{scheduledTaskId}',
      tags: ['Linux hostings'],
      summary: 'Delete a scheduled task',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        scheduledTaskId: z.string(),
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        scheduled_task_id: z.string().meta({ description: 'Id of the scheduled task.' }),
      }),
    ),
  putLinuxhostingsDomainNameSettingsGzipcompression: oc
    .route({
      method: 'PUT',
      path: '/linuxhostings/{domainName}/settings/gzipcompression',
      tags: ['Linux hostings'],
      summary: 'Enable/disable GZIP compression',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'Linux hosting domain name' }),
        enabled: z.boolean().meta({ description: 'Enabled' }).exactOptional(),
      }),
    ),
  postLinuxhostingsDomainNameSitesSiteNameHostheaders: oc
    .route({
      method: 'POST',
      path: '/linuxhostings/{domainName}/sites/{siteName}/hostheaders',
      tags: ['Linux hostings'],
      summary: 'Create a host header',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        siteName: z.string(),
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        site_name: z.string().meta({ description: 'Name of the site on the linux hosting.' }),
      }),
    ),
  putLinuxhostingsDomainNameSitesSiteNameHttp2Configuration: oc
    .route({
      method: 'PUT',
      path: '/linuxhostings/{domainName}/sites/{siteName}/http2/configuration',
      tags: ['Linux hostings'],
      summary: 'Configure HTTP/2',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        siteName: z.string(),
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        site_name: z
          .string()
          .meta({
            description:
              'Site name where HTTP/2 should be configured.<br />\r\nFor HTTP/2 to work correctly, the site must have ssl enabled.',
          }),
        enabled: z.boolean().meta({ description: 'Enable or disable HTTP/2.' }).exactOptional(),
      }),
    ),
  putLinuxhostingsDomainNameSshConfiguration: oc
    .route({
      method: 'PUT',
      path: '/linuxhostings/{domainName}/ssh/configuration',
      tags: ['Linux hostings'],
      summary: 'Configure SSH',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        enabled: z.boolean().meta({ description: 'Enable or disable SSH.' }).exactOptional(),
      }),
    ),
  getLinuxhostingsDomainNameSshKeys: oc
    .route({
      method: 'GET',
      path: '/linuxhostings/{domainName}/ssh/keys',
      tags: ['Linux hostings'],
      summary: 'Overview of SSH keys',
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
      }),
    )
    .output(z.array(SshKeySchema)),
  postLinuxhostingsDomainNameSshKeys: oc
    .route({
      method: 'POST',
      path: '/linuxhostings/{domainName}/ssh/keys',
      tags: ['Linux hostings'],
      summary: 'Add a SSH key',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        public_key: z.string().meta({ description: 'Public key' }).exactOptional(),
      }),
    ),
  deleteLinuxhostingsDomainNameSshKeysFingerprint: oc
    .route({
      method: 'DELETE',
      path: '/linuxhostings/{domainName}/ssh/keys/{fingerprint}',
      tags: ['Linux hostings'],
      summary: 'Delete a SSH key',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        fingerprint: z.string().meta({ description: 'Fingerprint of public key.' }),
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
      }),
    ),
  putLinuxhostingsDomainNameSslsettingsHostnameAutoredirect: oc
    .route({
      method: 'PUT',
      path: '/linuxhostings/{domainName}/sslsettings/{hostname}/autoredirect',
      tags: ['Linux hostings'],
      summary: 'Configure auto redirect',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        hostname: z.string().meta({ description: 'Specific hostname.' }),
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        enabled: z.boolean().meta({ description: 'Enabled' }).exactOptional(),
      }),
    ),
  putLinuxhostingsDomainNameSslsettingsHostnameLetsencrypt: oc
    .route({
      method: 'PUT',
      path: '/linuxhostings/{domainName}/sslsettings/{hostname}/letsencrypt',
      tags: ['Linux hostings'],
      summary: "Configure let's encrypt",
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        hostname: z.string().meta({ description: 'Specific hostname.' }),
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        enabled: z.boolean().meta({ description: 'Enabled' }).exactOptional(),
      }),
    ),
  postLinuxhostingsDomainNameSubsites: oc
    .route({
      method: 'POST',
      path: '/linuxhostings/{domainName}/subsites',
      tags: ['Linux hostings'],
      summary: 'Create a subsite',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        path: z
          .string()
          .meta({
            description:
              'Folder location for the subsite (when empty we use /subsites/site (e.g. /subsites/subsite.site.be)<br />\r\nThe path MUST pre-exist on the server. It WILL NOT be created automatically.',
          })
          .exactOptional(),
      }),
    ),
  deleteLinuxhostingsDomainNameSubsitesSiteName: oc
    .route({
      method: 'DELETE',
      path: '/linuxhostings/{domainName}/subsites/{siteName}',
      tags: ['Linux hostings'],
      summary: 'Delete a subsite',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        siteName: z.string(),
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        site_name: z.string().meta({ description: 'Name of the site on the linux hosting.' }),
      }),
    ),
  getMailboxes: oc
    .route({
      method: 'GET',
      path: '/mailboxes',
      tags: ['Mailboxes'],
      summary: 'Gets your mailboxes.',
      description: 'Currently only supports getting the mailboxes filtered by domain name.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        domain_name: z
          .string()
          .nullable()
          .meta({ description: 'Obligated domain name for getting mailboxes.' })
          .exactOptional(),
      }),
    )
    .output(z.array(MailboxSchema)),
  postMailboxes: oc
    .route({
      method: 'POST',
      path: '/mailboxes',
      tags: ['Mailboxes'],
      summary: 'Create a new mailbox.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(CreateMailboxRequestSchema),
  getMailboxesMailboxName: oc
    .route({
      method: 'GET',
      path: '/mailboxes/{mailboxName}',
      tags: ['Mailboxes'],
      summary: 'Get a specific mailbox',
      successDescription: 'Success',
    })
    .input(
      z.object({
        mailboxName: z.string(),
        mailbox_name: z.string().meta({ description: 'Mailbox name.' }),
      }),
    )
    .output(MailboxDetailSchema),
  deleteMailboxesMailboxName: oc
    .route({
      method: 'DELETE',
      path: '/mailboxes/{mailboxName}',
      tags: ['Mailboxes'],
      summary: 'Delete a mailbox',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        mailboxName: z.string(),
        mailbox_name: z.string().meta({ description: 'Mailbox name.' }),
      }),
    ),
  putMailboxesMailboxNameAutoforward: oc
    .route({
      method: 'PUT',
      path: '/mailboxes/{mailboxName}/autoforward',
      tags: ['Mailboxes'],
      summary: 'Configure auto-forward for mailbox',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        mailboxName: z.string(),
        mailbox_name: z.string().meta({ description: 'Mailbox name.' }),
        copy_to_myself: z.boolean().meta({ description: 'Copy to myself' }).exactOptional(),
        email_addresses: z
          .array(z.string())
          .meta({ description: 'E-mail addresses to which e-mails are forwarded' })
          .exactOptional(),
        enabled: z.boolean().meta({ description: 'Enabled' }).exactOptional(),
      }),
    ),
  putMailboxesMailboxNameAutoreply: oc
    .route({
      method: 'PUT',
      path: '/mailboxes/{mailboxName}/autoreply',
      tags: ['Mailboxes'],
      summary: 'Configure auto-reply for mailbox',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        mailboxName: z.string(),
        mailbox_name: z.string().meta({ description: 'Mailbox name.' }),
        enabled: z.boolean().meta({ description: 'Enabled' }).exactOptional(),
        message: z.string().meta({ description: 'Message' }).exactOptional(),
        subject: z.string().meta({ description: 'Subject' }).exactOptional(),
      }),
    ),
  putMailboxesMailboxNamePassword: oc
    .route({
      method: 'PUT',
      path: '/mailboxes/{mailboxName}/password',
      tags: ['Mailboxes'],
      summary: 'Change password for mailbox',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        mailboxName: z.string(),
        mailbox_name: z.string().meta({ description: 'Mailbox name.' }),
        password: z
          .string()
          .meta({
            description:
              'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
          })
          .exactOptional(),
      }),
    ),
  getMailzonesDomainName: oc
    .route({
      method: 'GET',
      path: '/mailzones/{domainName}',
      tags: ['Mail zones'],
      summary: 'Get the mail zone.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
      }),
    )
    .output(MailZoneSchema),
  postMailzonesDomainNameAliases: oc
    .route({
      method: 'POST',
      path: '/mailzones/{domainName}/aliases',
      tags: ['Mail zones'],
      summary: 'Create a new alias',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
        destinations: z
          .array(z.string())
          .meta({ description: 'The alias destination e-mail addresses' })
          .exactOptional(),
        email_address: z.string().meta({ description: 'The alias e-mail' }).exactOptional(),
      }),
    ),
  putMailzonesDomainNameAliasesEmailAddress: oc
    .route({
      method: 'PUT',
      path: '/mailzones/{domainName}/aliases/{emailAddress}',
      tags: ['Mail zones'],
      summary: 'Configure a alias',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        emailAddress: z.string(),
        domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
        email_address: z.string().meta({ description: 'Alias e-mail address.' }),
        destinations: z
          .array(z.string())
          .meta({ description: 'The alias destination e-mail addresses' })
          .exactOptional(),
      }),
    ),
  deleteMailzonesDomainNameAliasesEmailAddress: oc
    .route({
      method: 'DELETE',
      path: '/mailzones/{domainName}/aliases/{emailAddress}',
      tags: ['Mail zones'],
      summary: 'Delete a alias',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        emailAddress: z.string(),
        domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
        email_address: z.string().meta({ description: 'Alias e-mail address.' }),
      }),
    ),
  putMailzonesDomainNameAntispam: oc
    .route({
      method: 'PUT',
      path: '/mailzones/{domainName}/antispam',
      tags: ['Mail zones'],
      summary: 'Configure anti-spam for mail zone',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
        type: AntiSpamTypesSchema.exactOptional(),
      }),
    ),
  postMailzonesDomainNameCatchall: oc
    .route({
      method: 'POST',
      path: '/mailzones/{domainName}/catchall',
      tags: ['Mail zones'],
      summary: 'Create a catch-all on the mail zone',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
        email_address: z
          .string()
          .meta({
            description:
              'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases',
          })
          .exactOptional(),
      }),
    ),
  deleteMailzonesDomainNameCatchallEmailAddress: oc
    .route({
      method: 'DELETE',
      path: '/mailzones/{domainName}/catchall/{emailAddress}',
      tags: ['Mail zones'],
      summary: 'Delete a catch-all on the mail zone',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        emailAddress: z.string(),
        domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
        email_address: z
          .string()
          .meta({
            description:
              'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases.',
          }),
      }),
    ),
  postMailzonesDomainNameSmtpdomains: oc
    .route({
      method: 'POST',
      path: '/mailzones/{domainName}/smtpdomains',
      tags: ['Mail zones'],
      summary: 'Create an extra smtp domain',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
        hostname: z.string().meta({ description: 'The smtp domain name' }).exactOptional(),
      }),
    ),
  putMailzonesDomainNameSmtpdomainsHostname: oc
    .route({
      method: 'PUT',
      path: '/mailzones/{domainName}/smtpdomains/{hostname}',
      tags: ['Mail zones'],
      summary: 'Configure an extra smtp domain',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        hostname: z.string().meta({ description: 'Smtp domain name.' }),
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
        enabled: z.boolean().meta({ description: 'Enabled' }).exactOptional(),
      }),
    ),
  deleteMailzonesDomainNameSmtpdomainsHostname: oc
    .route({
      method: 'DELETE',
      path: '/mailzones/{domainName}/smtpdomains/{hostname}',
      tags: ['Mail zones'],
      summary: 'Delete an extra smtp domain',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        hostname: z.string().meta({ description: 'Smtp domain name.' }),
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
      }),
    ),
  getMysqldatabases: oc
    .route({
      method: 'GET',
      path: '/mysqldatabases',
      tags: ['MySql databases'],
      summary: 'Overview of mysql databases',
      successDescription: 'Success',
    })
    .input(
      z.object({
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The number of items to skip in the resultset.' })
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(MySqlDatabaseSchema)),
  postMysqldatabases: oc
    .route({
      method: 'POST',
      path: '/mysqldatabases',
      tags: ['MySql databases'],
      summary: 'Create a new mysql database',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(CreateMySqlDatabaseSchema),
  getMysqldatabasesDatabaseName: oc
    .route({
      method: 'GET',
      path: '/mysqldatabases/{databaseName}',
      tags: ['MySql databases'],
      summary: 'Get a specific database',
      successDescription: 'Success',
    })
    .input(z.object({ databaseName: z.string(), database_name: z.string() }))
    .output(MySqlDatabaseSchema),
  deleteMysqldatabasesDatabaseName: oc
    .route({
      method: 'DELETE',
      path: '/mysqldatabases/{databaseName}',
      tags: ['MySql databases'],
      summary: 'Delete a mysql database',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        databaseName: z.string(),
        database_name: z.string().meta({ description: 'Name of the database.' }),
      }),
    ),
  getMysqldatabasesDatabaseNameUsers: oc
    .route({
      method: 'GET',
      path: '/mysqldatabases/{databaseName}/users',
      tags: ['MySql databases'],
      summary: 'Overview of mysql users',
      successDescription: 'Success',
    })
    .input(
      z.object({
        databaseName: z.string(),
        database_name: z.string().meta({ description: 'Name of the database.' }),
      }),
    )
    .output(z.array(MySqlUserSchema)),
  postMysqldatabasesDatabaseNameUsers: oc
    .route({
      method: 'POST',
      path: '/mysqldatabases/{databaseName}/users',
      tags: ['MySql databases'],
      summary: 'Create a new mysql user',
      description: 'The creation of a new mysql user will result in a user with read_only rights.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        databaseName: z.string(),
        database_name: z.string().meta({ description: 'Name of the database.' }),
        name: z
          .string()
          .meta({
            description:
              'User name<br />\r\nUser names have to adhere to following rules:<br /><ul><li>Between 2-14 characters.</li><li>Must be a mix of letters and/or digits.</li><li>Must be lower cased.</li><li>Cannot contain spaces.</li></ul>',
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
          })
          .exactOptional(),
      }),
    ),
  deleteMysqldatabasesDatabaseNameUsersUserName: oc
    .route({
      method: 'DELETE',
      path: '/mysqldatabases/{databaseName}/users/{userName}',
      tags: ['MySql databases'],
      summary: 'Delete a mysql user',
      description: 'The deletion of a mysql user is allowed for users with read_only rights.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        databaseName: z.string(),
        userName: z.string(),
        database_name: z.string().meta({ description: 'Name of the database.' }),
        user_name: z.string().meta({ description: 'Name of the user.' }),
      }),
    ),
  putMysqldatabasesDatabaseNameUsersUserNamePassword: oc
    .route({
      method: 'PUT',
      path: '/mysqldatabases/{databaseName}/users/{userName}/password',
      tags: ['MySql databases'],
      summary: 'Change password for mysql user',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        databaseName: z.string(),
        userName: z.string(),
        database_name: z.string().meta({ description: 'Name of the database.' }),
        user_name: z.string().meta({ description: 'Name of the user.' }),
        password: z
          .string()
          .meta({
            description:
              'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
          })
          .exactOptional(),
      }),
    ),
  putMysqldatabasesDatabaseNameUsersUserNameStatus: oc
    .route({
      method: 'PUT',
      path: '/mysqldatabases/{databaseName}/users/{userName}/status',
      tags: ['MySql databases'],
      summary: 'Enable/disable mysql user',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        databaseName: z.string(),
        userName: z.string(),
        database_name: z.string().meta({ description: 'Name of the database.' }),
        user_name: z.string().meta({ description: 'Name of the user.' }),
        enabled: z.boolean().meta({ description: 'Enabled' }).exactOptional(),
      }),
    ),
  getProvisioningjobsJobId: oc
    .route({
      method: 'GET',
      path: '/provisioningjobs/{jobId}',
      tags: ['Provisioning jobs'],
      summary: 'Detail of a provisioning job',
      description:
        'Provisioning failures may occur. Contact support in the event of a failure or wait for error resolution.<br />\r\nDo NOT retry provisioning until the job reports finished or cancelled.',
      successDescription: 'Success',
    })
    .input(z.object({ jobId: z.string(), job_id: z.uuid() }))
    .output(ProvisioningJobInfoSchema),
  getServicepacks: oc
    .route({
      method: 'GET',
      path: '/servicepacks',
      tags: ['Servicepacks'],
      summary: 'Overview of service packs',
      successDescription: 'Success',
    })
    .output(z.array(ServicepackSchema)),
  getSsh: oc
    .route({
      method: 'GET',
      path: '/ssh',
      tags: ['SSH'],
      summary: 'Overview of SSH keys',
      successDescription: 'Success',
    })
    .input(
      z.object({
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The number of items to skip in the resultset.' })
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(SshKeyDetailSchema)),
  getSslcertificaterequests: oc
    .route({
      method: 'GET',
      path: '/sslcertificaterequests',
      tags: ['SSL certificate requests'],
      summary: 'Overview of SSL certificate requests',
      successDescription: 'Success',
    })
    .input(
      z.object({
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The number of items to skip in the resultset.' })
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(SslCertificateRequestSchema)),
  postSslcertificaterequests: oc
    .route({
      method: 'POST',
      path: '/sslcertificaterequests',
      tags: ['SSL certificate requests'],
      summary: 'Add a SSL certificate request',
      description:
        'Executing this method causes the purchase of a paying product.<br />\r\nLog on to our website to see your current (renewal) prices or contact our Sales department.<br />\r\nPlease note that promotional pricing does not apply for purchases made through our API.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(CreateSslCertificateRequestSchema),
  getSslcertificaterequestsId: oc
    .route({
      method: 'GET',
      path: '/sslcertificaterequests/{id}',
      tags: ['SSL certificate requests'],
      summary: 'Detail of a SSL certificate request',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The id of the certificate request.' }),
      }),
    )
    .output(SslCertificateRequestDetailSchema),
  putSslcertificaterequestsId: oc
    .route({
      method: 'PUT',
      path: '/sslcertificaterequests/{id}',
      tags: ['SSL certificate requests'],
      summary: 'Verify the SSL certificate request domain validations',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The id of the certificate request.' }),
      }),
    ),
  getSslcertificates: oc
    .route({
      method: 'GET',
      path: '/sslcertificates',
      tags: ['SSL certificates'],
      summary: 'Overview of SSL certificates',
      successDescription: 'Success',
    })
    .input(
      z.object({
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The number of items to skip in the resultset.' })
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(SslCertificateSchema)),
  getSslcertificatesSha1Fingerprint: oc
    .route({
      method: 'GET',
      path: '/sslcertificates/{sha1Fingerprint}',
      tags: ['SSL certificates'],
      summary: 'Detail of a SSL certificate',
      successDescription: 'Success',
    })
    .input(
      z.object({
        sha1Fingerprint: z.string(),
        sha1_fingerprint: z
          .string()
          .meta({ description: 'The SHA-1 fingerprint of the certificate.' }),
      }),
    )
    .output(SslCertificateDetailSchema),
  getSslcertificatesSha1FingerprintDownload: oc
    .route({
      method: 'GET',
      path: '/sslcertificates/{sha1Fingerprint}/download',
      tags: ['SSL certificates'],
      summary: 'Download a SSL certificate',
      description:
        'Returns the certifcate as binary data with the content-type and the filename information in the response headers.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        sha1Fingerprint: z.string(),
        sha1_fingerprint: z
          .string()
          .meta({ description: 'The SHA-1 fingerprint of the certificate.' }),
        file_format: SslCertificateFileFormatSchema,
        password: z
          .string()
          .meta({ description: 'The password used to protect the certificate file.<br />' }),
      }),
    )
    .output(z.file()),
  getWindowshostings: oc
    .route({
      method: 'GET',
      path: '/windowshostings',
      tags: ['Windows hostings'],
      summary: 'Overview of windows hostings',
      successDescription: 'Success',
    })
    .input(
      z.object({
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The number of items to skip in the resultset.' })
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(WindowsHostingSchema)),
  getWindowshostingsDomainName: oc
    .route({
      method: 'GET',
      path: '/windowshostings/{domainName}',
      tags: ['Windows hostings'],
      summary: 'Windows hosting detail',
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z.string(),
        domain_name: z.string().meta({ description: 'The Windows hosting domain name.' }),
      }),
    )
    .output(WindowsHostingDetailSchema),
}
