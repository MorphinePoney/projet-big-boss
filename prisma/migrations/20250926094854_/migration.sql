/*
  Warnings:

  - You are about to drop the column `raisonSocial` on the `ceo` table. All the data in the column will be lost.
  - Added the required column `companyName` to the `Ceo` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `ceo` DROP COLUMN `raisonSocial`,
    ADD COLUMN `companyName` VARCHAR(255) NOT NULL;
