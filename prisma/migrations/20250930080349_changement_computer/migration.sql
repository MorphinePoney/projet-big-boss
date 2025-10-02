/*
  Warnings:

  - You are about to drop the column `macAdress` on the `computer` table. All the data in the column will be lost.
  - You are about to drop the column `firsrName` on the `employe` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[macAddress]` on the table `Computer` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `macAddress` to the `Computer` table without a default value. This is not possible if the table is not empty.
  - Added the required column `ceoId` to the `Employe` table without a default value. This is not possible if the table is not empty.
  - Added the required column `firstName` to the `Employe` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `computer` DROP COLUMN `macAdress`,
    ADD COLUMN `macAddress` VARCHAR(255) NOT NULL;

-- AlterTable
ALTER TABLE `employe` DROP COLUMN `firsrName`,
    ADD COLUMN `ceoId` INTEGER NOT NULL,
    ADD COLUMN `firstName` VARCHAR(255) NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX `Computer_macAddress_key` ON `Computer`(`macAddress`);

-- AddForeignKey
ALTER TABLE `Employe` ADD CONSTRAINT `Employe_ceoId_fkey` FOREIGN KEY (`ceoId`) REFERENCES `Ceo`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
