import _ from "lodash";

/** DHIS2 versions with event chart/report scripts packaged in public/<version>/ */
export const packagedPluginVersions = [239, 240, 241] as const;

/**
 * There are no event chart/report scripts packaged for DHIS2 2.42+, so newer servers use the newest
 * ones available. Versions older than the packaged ones are returned unchanged.
 */
export function getLegacyPluginVersion(serverVersion: string): string {
    const newestCompatible = _.max(packagedPluginVersions.filter(version => version <= Number(serverVersion)));
    return newestCompatible ? newestCompatible.toString() : serverVersion;
}
