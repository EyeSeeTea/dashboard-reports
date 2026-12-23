import { describe, expect, it } from "vitest";
import { getLegacyPluginVersion, packagedPluginVersions } from "../legacyPluginVersion";

const packagedScripts = Object.keys(import.meta.glob("/public/*/event*.min.js"));

describe("getLegacyPluginVersion", () => {
    it.each(["239", "240", "241"])("uses the matching scripts for packaged version %s", version => {
        expect(getLegacyPluginVersion(version)).toEqual(version);
    });

    it.each(["242", "243", "244"])("falls back to the newest packaged scripts for version %s", version => {
        expect(getLegacyPluginVersion(version)).toEqual("241");
    });

    it("keeps versions older than the packaged ones unchanged", () => {
        expect(getLegacyPluginVersion("238")).toEqual("238");
    });

    it("lists exactly the versions that have both scripts packaged", () => {
        const expectedScripts = packagedPluginVersions.flatMap(version => [
            `/public/${version}/eventchart.min.js`,
            `/public/${version}/eventreport.min.js`,
        ]);
        expect([...packagedScripts].sort()).toEqual(expectedScripts);
    });
});
