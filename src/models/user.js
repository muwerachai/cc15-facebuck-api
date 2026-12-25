module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define(
    "User",
    {
      firstName: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: true
        }
      },
      lastName: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: true
        }
      },
      email: {
        type: DataTypes.STRING,
        unique: true,
        validate: {
          isEmail: true
        }
      },
      mobile: {
        type: DataTypes.STRING,
        unique: true,
        validate: {
          is: /^[0-9]{10}$/
        }
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false
      },
      profileImage: DataTypes.STRING,
      coverImage: DataTypes.STRING
    },
    {
      underscored: true
    }
  );
  User.associate = (db) => {
    User.hasMany(db.Post, {
      foreignkey: {
        name: "userId",
        allowNull: false
      },
      onDelete: "RESTRICT"
    });

    User.hasMany(db.Comment, {
      foreignkey: {
        name: "userId",
        allowNull: false
      },
      onDelete: "RESTRICT"
    });

    User.hasMany(db.Like, {
      foreignkey: {
        name: "userId",
        allowNull: false
      },
      onDelete: "RESTRICT"
    });

    User.hasMany(db.Friend, {
      as: "Requester",
      foreignkey: {
        name: "requesterId",
        allowNull: false
      },
      onDelete: "RESTRICT"
    });

    User.hasMany(db.Friend, {
      as: "Accepter",
      foreignkey: {
        name: "accepterId",
        allowNull: false
      },
      onDelete: "RESTRICT"
    });
  };
  return User;
};
