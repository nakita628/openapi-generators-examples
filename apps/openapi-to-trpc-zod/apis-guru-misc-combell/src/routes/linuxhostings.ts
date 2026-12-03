import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  LinuxHostingDetailSchema,
  LinuxHostingSchema,
  PhpVersionSchema,
  ScheduledTaskSchema,
  SshKeySchema,
} from '../components'

const t = initTRPC.create()

export const linuxhostingsRouter = t.router({
  getLinuxhostings: t.procedure
    .input(
      z.object({
        skip: z
          .int32()
          .meta({ description: 'The number of items to skip in the resultset.' })
          .exactOptional(),
        take: z
          .int32()
          .meta({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(LinuxHostingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLinuxhostingsDomainName: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'The Linux hosting domain name.' }),
        domainName: z.string(),
      }),
    )
    .output(LinuxHostingDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNameFtpConfiguration: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        domainName: z.string(),
        enabled: z.boolean().meta({ description: 'Enable or disable FTP.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNamePhpsettingsApcu: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name' }),
        domainName: z.string(),
        apcu_size: z.int32().meta({ description: 'The APcu size.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Enables or disables APC.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLinuxhostingsDomainNamePhpsettingsAvailableversions: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        domainName: z.string(),
      }),
    )
    .output(z.array(PhpVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNamePhpsettingsMemorylimit: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        domainName: z.string(),
        memory_limit: z.int32().meta({ description: 'The php memory limit' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNamePhpsettingsVersion: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        domainName: z.string(),
        version: z.string().meta({ description: 'Php version' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLinuxhostingsDomainNameScheduledtasks: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        domainName: z.string(),
      }),
    )
    .output(z.array(ScheduledTaskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLinuxhostingsDomainNameScheduledtasks: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        domainName: z.string(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLinuxhostingsDomainNameScheduledtasksScheduledTaskId: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        scheduled_task_id: z.string().meta({ description: 'Id of the scheduled task.' }),
        domainName: z.string(),
        scheduledTaskId: z.string(),
      }),
    )
    .output(ScheduledTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNameScheduledtasksScheduledTaskId: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        scheduled_task_id: z.string().meta({ description: 'Id of the scheduled task.' }),
        domainName: z.string(),
        scheduledTaskId: z.string(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLinuxhostingsDomainNameScheduledtasksScheduledTaskId: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        scheduled_task_id: z.string().meta({ description: 'Id of the scheduled task.' }),
        domainName: z.string(),
        scheduledTaskId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNameSettingsGzipcompression: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name' }),
        domainName: z.string(),
        enabled: z.boolean().meta({ description: 'Enabled' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLinuxhostingsDomainNameSitesSiteNameHostheaders: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        site_name: z.string().meta({ description: 'Name of the site on the linux hosting.' }),
        domainName: z.string(),
        siteName: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNameSitesSiteNameHttp2Configuration: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        site_name: z
          .string()
          .meta({
            description:
              'Site name where HTTP/2 should be configured.<br />\r\nFor HTTP/2 to work correctly, the site must have ssl enabled.',
          }),
        domainName: z.string(),
        siteName: z.string(),
        enabled: z.boolean().meta({ description: 'Enable or disable HTTP/2.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNameSshConfiguration: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        domainName: z.string(),
        enabled: z.boolean().meta({ description: 'Enable or disable SSH.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLinuxhostingsDomainNameSshKeys: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        domainName: z.string(),
      }),
    )
    .output(z.array(SshKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLinuxhostingsDomainNameSshKeys: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        domainName: z.string(),
        public_key: z.string().meta({ description: 'Public key' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLinuxhostingsDomainNameSshKeysFingerprint: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        fingerprint: z.string().meta({ description: 'Fingerprint of public key.' }),
        domainName: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNameSslsettingsHostnameAutoredirect: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        hostname: z.string().meta({ description: 'Specific hostname.' }),
        domainName: z.string(),
        enabled: z.boolean().meta({ description: 'Enabled' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNameSslsettingsHostnameLetsencrypt: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        hostname: z.string().meta({ description: 'Specific hostname.' }),
        domainName: z.string(),
        enabled: z.boolean().meta({ description: 'Enabled' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLinuxhostingsDomainNameSubsites: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        domainName: z.string(),
        path: z
          .string()
          .meta({
            description:
              'Folder location for the subsite (when empty we use /subsites/site (e.g. /subsites/subsite.site.be)<br />\r\nThe path MUST pre-exist on the server. It WILL NOT be created automatically.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLinuxhostingsDomainNameSubsitesSiteName: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        site_name: z.string().meta({ description: 'Name of the site on the linux hosting.' }),
        domainName: z.string(),
        siteName: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
