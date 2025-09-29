/*
  Warnings:

  - A unique constraint covering the columns `[companyName]` on the table `Ceo` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[siret]` on the table `Ceo` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[mail]` on the table `Employe` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[computerId]` on the table `Employe` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE `employe` ADD COLUMN `computerId` INTEGER NULL;

-- CreateIndex
CREATE UNIQUE INDEX `Ceo_companyName_key` ON `Ceo`(`companyName`);

-- CreateIndex
CREATE UNIQUE INDEX `Ceo_siret_key` ON `Ceo`(`siret`);

-- CreateIndex
CREATE UNIQUE INDEX `Employe_mail_key` ON `Employe`(`mail`);

-- CreateIndex
CREATE UNIQUE INDEX `Employe_computerId_key` ON `Employe`(`computerId`);

-- AddForeignKey
ALTER TABLE `Employe` ADD CONSTRAINT `Employe_computerId_fkey` FOREIGN KEY (`computerId`) REFERENCES `Computer`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
