-- MariaDB dump 10.19  Distrib 10.4.28-MariaDB, for osx10.10 (x86_64)
--
-- Host: localhost    Database: brewandbloom
-- ------------------------------------------------------
-- Server version	10.4.28-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `Menu`
--

DROP TABLE IF EXISTS `Menu`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `Menu` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `item_name` varchar(100) DEFAULT NULL,
  `item_desc` varchar(100) DEFAULT NULL,
  `price` decimal(5,2) DEFAULT NULL,
  `size` varchar(10) DEFAULT NULL,
  `image_path` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Menu`
--

LOCK TABLES `Menu` WRITE;
/*!40000 ALTER TABLE `Menu` DISABLE KEYS */;
INSERT INTO `Menu` VALUES (5,'Espresso','Rich and bold shot of pure coffee.',3.50,'1oz','img/menu/menu_6925e9a098b9f9.54692996.jpeg'),(6,'Cappuccino','Espresso with steamed milk and a frothy top.',4.50,'12oz','img/menu/menu_6925ea5f87ca13.46762461.jpeg'),(7,'Latte','Smooth blend of espresso and creamy steamed milk.',4.75,'12oz','img/menu/menu_6925ea7dc08ec8.50128723.jpeg'),(8,'Mocha','Chocolatey espresso delight topped with whipped cream.',5.00,'12oz','img/menu/menu_6925ea9acbc644.81030089.png'),(9,'Regular Matcha Latte','Traditional Japanese green tea with steamed milk.',4.50,'12oz','img/menu/menu_6925eb02f0c924.21814402.jpeg'),(10,'Strawberry Matcha Latte','Fruity twist on classic matcha with fresh strawberry puree.',5.00,'16oz','img/menu/menu_6925eb38e1cbf1.59304455.png'),(11,'Mango Matcha Latte','Sweet mango blended with smooth matcha.',5.25,'16oz','img/menu/menu_6925eb60903965.83916471.jpeg'),(12,'Croissant','Flaky, buttery French classic.',3.00,'1ct','img/menu/menu_6925ebb167e762.65038322.jpeg'),(13,'Macaroons','Colorful, chewy almond delights.',5.00,'2ct','img/menu/menu_6925ebfd63dab7.29040926.jpeg'),(14,'Assorted Cupcakes','Mini cakes in a variety of flavors.',3.50,'1ct','img/menu/menu_6925ec4f3107f1.19602343.jpeg'),(15,'Cinnamon Roll','Sweet, gooey, and cinnamon-packed pastry.',3.75,'1ct','img/menu/menu_6925ecad25e2d0.94695719.png'),(16,'Chef\'s Special: Honey Rose Latte','A silky blend of espresso, steamed milk, wildflower honey, and a hint of rose-delicate, fragrant, an',8.00,'16oz','img/menu/menu_6925f274f26168.64823501.jpeg');
/*!40000 ALTER TABLE `Menu` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-11-30 15:03:53
